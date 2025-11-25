import React, { useRef, useState } from 'react';
import { FileUp , FileCodeCorner, FileBracesCorner, FilePen, FileCheckCorner } from 'lucide-react';
import { saveAs } from 'file-saver';
import { motion } from "framer-motion";
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf';

// Use Vite/Rolldown-compatible worker URL
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.js',
  import.meta.url
).toString();

export default function PdfConverter() {
  const fileInputRef = useRef(null);
  const dropRef = useRef(null);
  const [fileName, setFileName] = useState('');
  const [status, setStatus] = useState('Upload a PDF to get started');
  const [formats, setFormats] = useState({ html: false, json: false, markdown: false, outline: false });
  const [output, setOutput] = useState('');

  // minimal JSON store of pages (used by copy/download)
  const [jsonOut, setJsonOut] = useState(null);

  // drag/drop handlers
  const onDrop = async (e) => {
    e.preventDefault();
    const f = (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) || null;
    if (f) await handleFile(f);
  };
  const onDragOver = (e) => { e.preventDefault(); };

  const handleFile = async (fileOrEvent) => {
    const file = fileOrEvent?.target ? fileOrEvent.target.files?.[0] : fileOrEvent;
    if (!file) return;
    if (file.type !== 'application/pdf') {
      setStatus('Please upload a PDF file');
      return;
    }

    setFileName(file.name);
    setStatus('Loading PDF...');

    try {
      const arrayBuffer = await file.arrayBuffer();
      const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
      const pdf = await loadingTask.promise;
      setStatus(`Extracting ${pdf.numPages} page(s)...`);

      const pages = [];
      for (let p = 1; p <= pdf.numPages; ++p) {
        const page = await pdf.getPage(p);
        const textContent = await page.getTextContent();
        const text = textContent.items.map(i => i.str).join(' ');
        pages.push({ pageNumber: p, text });
      }

      const json = { fileName: file.name, numPages: pdf.numPages, pages };
      setJsonOut(json);

      // produce outputs
      const html = buildHTML(json);
      const md = buildMarkdown(json);

      if (formats.json) setOutput(JSON.stringify(json, null, 2));
      else if (formats.markdown) setOutput(md);
      else if (formats.outline) setOutput('No outline available for this PDF in this demo');
      else setOutput(html); // default html

      setStatus('Conversion complete');
    } catch (err) {
      console.error(err);
      setStatus('Failed to parse PDF — see console');
    }
  };

  function buildHTML(json) {
    return json.pages.map(p => `<section class="page"><h3>Page ${p.pageNumber}</h3><p>${escapeHtml(p.text)}</p></section>`).join('');
  }
  function buildMarkdown(json) {
    return json.pages.map(p => `## Page ${p.pageNumber}\n\n${p.text}\n\n`).join('\n');
  }
  function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>"]/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[s]));
  }

  function toggleFormat(k) {
    // make exactly one format true
    const next = {
      html: false,
      json: false,
      markdown: false,
      outline: false,
      [k]: true,
    };

    setFormats(next);

    if (!jsonOut) return;

    if (k === 'json') {
      setOutput(JSON.stringify(jsonOut, null, 2));
    } else if (k === 'markdown') {
      setOutput(buildMarkdown(jsonOut));
    } else if (k === 'outline') {
      setOutput('Outline not available');
    } else {
      // html
      setOutput(buildHTML(jsonOut));
    }
  }


  function downloadOutput() {
    if (!output) return;
    const ext = formats.json ? 'json' : formats.markdown ? 'md' : formats.outline ? 'txt' : 'html';
    const blob = new Blob([output], { type: 'text/plain;charset=utf-8' });
    saveAs(blob, (fileName ? fileName.replace(/\.pdf$/i,'') : 'output') + '.' + ext);
  }

  async function copyOutput() {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setStatus('Copied to clipboard');
      setTimeout(()=> setStatus('Conversion complete'), 1200);
    } catch (err) {
      console.error(err);
      setStatus('Copy failed');
    }
  }

  return (
    <div className="converter-root">
      <section className="upload-card">
        <h2 className="section-title">Upload File</h2>

        <div
          className="dropzone"
          ref={dropRef}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onClick={() => fileInputRef.current.click()}
        >
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <FileUp
              className="drop-icon text-blue-600 hover:text-blue-800 transition"
            />
          </motion.div>

          <div className="drop-text">Drag &amp; drop or click to upload</div>
          <div className="drop-sub">Maximum file size: 50MB per file</div>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf"
            onChange={handleFile}
            style={{ display: 'none' }}
          />
        </div>

        <div className="format-row">
          <button
            className={`format-btn flex items-center gap-2 ${formats.html ? 'active' : ''}`}
            onClick={() => toggleFormat('html')}>
            <FileCodeCorner size={24} className="icon-file-code-corner" />HTML</button>
          <button
            className={`format-btn flex items-center gap-2 ${formats.json ? 'active' : ''}`}
            onClick={() => toggleFormat('json')}>
            <FileBracesCorner size={24} className="icon-file-braces-corner" />JSON</button>
          <button
            className={`format-btn flex items-center gap-2 ${formats.markdown ? 'active' : ''}`}
            onClick={() => toggleFormat('markdown')}>
            <FilePen size={24} className="icon-file-pen" />Markdown</button>
          <button
            className={`format-btn flex items-center gap-2 ${formats.outline ? 'active' : ''}`}
            onClick={() => toggleFormat('outline')}>
            <FileCheckCorner size={24} className="icon-file-check-corner" />Outline</button>
          
        </div>

        <div className="upload-info">{status}</div>
      </section>

      <section className="output-card">
        <h3 className="output-title">Output</h3>

        <div className="output-box">
          {output ? (
            formats.html ? <div className="render-html" dangerouslySetInnerHTML={{ __html: output }} /> :
            <pre className="render-pre">{output}</pre>
          ) : (
            <div className="blank-state">No output yet. Convert a PDF to see results here.</div>
          )}
        </div>

        <div className="bottom-actions">
          <div className="left-meta">{fileName || 'No file selected'}</div>
          <div className="actions">
            <button className="btn small" onClick={downloadOutput}>Download</button>
            <button className="btn small outline" onClick={copyOutput}>Copy</button>
          </div>
        </div>
      </section>
    </div>
  );
}
