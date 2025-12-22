
# PDFConvert

PDFConvert is a modern, browser-based PDF conversion tool built using **Vite + React**.  
It allows users to upload a PDF and instantly convert it into **HTML, JSON, Markdown, or Outline** formats, with options to **preview, copy, and download** the results.

The entire conversion runs **client-side** using `pdfjs-dist` — no backend required.

---

## 🚀 Features

- 📄 Upload PDFs via **click or drag & drop**
- 🔄 Convert PDF content into:
  - HTML
  - JSON
  - Markdown
  - Outline (basic)
- 👀 Live preview of converted output
- 📋 One-click **Copy to Clipboard**
- ⬇️ **Download** converted files
- ⚡ Built with **Vite (Rolldown)** for fast development
- 🌐 Runs completely in the browser (no server)

---

## 🛠️ Tech Stack

- **Frontend:** React
- **Bundler:** Vite (Rolldown-powered)
- **PDF Parsing:** pdfjs-dist
- **File Utilities:** file-saver
- **Styling:** Custom CSS (no framework)

---

## 📂 Project Structure

```

.
├── public/
│   └── logo.png
├── src/
│   ├── App.jsx
│   ├── PdfConverter.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── README.md

````

---

## ⚙️ Setup & Run Locally

### 1️⃣ Prerequisites
- Node.js **v18+** recommended
- npm or yarn

### 2️⃣ Clone the repository
```bash
git clone https://github.com/your-username/pdfconvert.git
cd pdfconvert
````

### 3️⃣ Install dependencies

```bash
npm install
```

### 4️⃣ Start development server

```bash
npm run dev
```

Open your browser at:

```
http://localhost:5173
```

---

## 🧠 How It Works

* Uses **PDF.js (`pdfjs-dist`)** to extract text from each page
* Converts extracted text into different formats on demand
* Uses a **Vite/Rolldown-compatible PDF worker** for stable builds
* No file is uploaded to a server — everything stays in the browser

---

## 📌 Notes

* Large PDFs may take a few seconds to process
* Outline extraction depends on PDF bookmarks (not all PDFs include them)
* ESLint is **not required** for this project

---

## 📈 Possible Improvements

* Better layout-aware text extraction
* True heading detection for Outline mode
* Page-by-page export
* Server-side processing for very large PDFs
* OCR support for scanned PDFs

---


 Built with ❤️ using Vite + React

