import React from 'react';
import PdfConverter from './PdfConverter';

export default function App() {
  return (
    <div className="app-bg">
      <header className="topbar">
        <div className="brand">
          {/* Using the uploaded image file path so your dev server will show the same logo */}
          <img src="textract_d.svg" alt="logo" className="logo" />
          <div>
            <div className="brand-title">Textract</div>
            <div className="brand-sub">Convert PDFs to HTML, JSON, Markdown & Outlines</div>
          </div>
        </div>
      </header>

      <main className="container">
        <PdfConverter />
      </main>

      <footer className="site-footer">
        Textract • Extract and convert your PDFs to multiple formats instantly
      </footer>
    </div>
  );
}
