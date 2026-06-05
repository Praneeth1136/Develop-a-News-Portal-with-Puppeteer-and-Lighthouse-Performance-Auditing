# Aether News Portal & Automated Performance Audit Suite

Aether News is a premium, high-performance news portal built using Server-Side Rendering (SSR) in Node.js/Express. It incorporates a comprehensive automated performance auditing suite powered by Puppeteer and Google Lighthouse.

---

## ⚡ Performance Audit Results

Thanks to Server-Side Rendering and critical font/asset optimizations, Aether News achieves a **perfect 100/100 score** for both Performance and Accessibility across all tested routes:

| Page / Route | Performance | Accessibility | First Contentful Paint (FCP) | Largest Contentful Paint (LCP) | Cumulative Layout Shift (CLS) | Total Blocking Time (TBT) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Articles Listing** (`/articles`) | **100 / 100** | **100 / 100** | **~0.97s** (Target: ≤ 2.0s) | **~1.71s** (Target: ≤ 2.5s) | **0.00** (Target: ≤ 0.1) | **0ms** (Target: ≤ 300ms) |
| **Article Detail** (`/article/1`) | **100 / 100** | **100 / 100** | **~0.98s** (Target: ≤ 2.0s) | **~1.72s** (Target: ≤ 2.5s) | **0.00** (Target: ≤ 0.1) | **0ms** (Target: ≤ 300ms) |

---

## 🚀 Quick Start (Single Command Execution)

To automatically install dependencies, launch the local server, run the Lighthouse performance test suite, generate reports, and shut down the server, run the following single command in your terminal:

```bash
npm install && npm run test:performance
```

---

## 📂 Project Structure

```
├── package.json          # Project configuration, dependencies, and scripts
├── server.js             # Express application server with Server-Side Rendering (SSR)
├── generate-images.js    # Utility script generating unique card SVGs with modern design tokens
├── run-tests.js          # Sequential performance test orchestrator script
├── public/               # Public assets directory
│   ├── app.js            # Client-side bootstrap and logs
│   ├── mock-data.js      # Module exporting 20 mock articles (each > 500 words)
│   ├── styles.css        # Premium dark glassmorphic stylesheet
│   └── images/           # Generated SVGs used as article headers
└── tests/
    └── performance/      # Performance audit scripts
        ├── lighthouse-articles.test.js
        └── lighthouse-detail.test.js
```

---

## 🛠️ Optimizations Implemented

1. **Server-Side Rendering (SSR)**: Renders HTML complete with article details on the server. This completely eliminates client-side routing latency, loader spinner layout shifts (CLS = 0), and delays associated with client-side framework boot times.
2. **Non-Blocking Asset Delivery**: Configured Google Fonts to load asynchronously via preloading (`rel="preload" as="style"`), preventing fonts from blocking the First Contentful Paint.
3. **Layout Shift Prevention**: Specified strict `aspect-ratio` rules (`aspect-ratio: 16 / 9`) and layout dimensions (`width`, `height`) on all article images inside grids, reducing layout shift to virtually `0.0`.
4. **Lazy Loading (`loading="lazy"`)**: Enabled lazy loading on all list images, deferring offscreen asset downloads and preserving initial page load bandwidth.
5. **Modern Vector Graphics**: Programmatically generated lightweight, high-performance SVGs featuring custom CSS variables, gradients, and glowing drop-shadows to ensure high-fidelity aesthetics with minimal weight.

---

## 👨‍💻 Manual Execution

If you prefer to start and test the application manually in separate terminals:

### 1. Start the server
```bash
npm start
```
The application will be accessible at: **`http://localhost:3000/articles`**

### 2. Run the audits (in another terminal)
```bash
npm run test:performance
```
The audits will run and populate JSON results in the `performance-reports/` folder.
