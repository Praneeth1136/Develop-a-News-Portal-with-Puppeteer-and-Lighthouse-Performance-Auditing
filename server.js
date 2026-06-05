// server.js
const express = require('express');
const path = require('path');
const articles = require('./public/mock-data.js');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static assets from public folder (CSS, JS, images)
app.use(express.static(path.join(__dirname, 'public')));

// HTML Layout template
function getLayout(content, title = 'Aether News') {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Aether News - A modern, high-performance news portal for cutting-edge science, technology, and environment updates.">
  <title>${title} | Cosmic Truth & Technology Insights</title>
  
  <!-- Preconnect and non-blocking load for Google Fonts to maximize FCP/LCP -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preload" href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap" as="style" onload="this.onload=null;this.rel='stylesheet'">
  <noscript>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
  </noscript>
  
  <!-- CSS Stylesheet -->
  <link rel="stylesheet" href="/styles.css">
  
  <!-- Client Script -->
  <script src="/app.js" defer></script>
</head>
<body>
  <!-- Header Section with Logo and Branding -->
  <header class="app-header">
    <div class="header-container">
      <a href="/articles" class="logo-link" id="logo-branding">
        <span class="logo-accent">AETHER</span> NEWS
      </a>
      <p class="tagline">Cosmic Truth & Technology Insights</p>
    </div>
  </header>

  <!-- Main Dynamic SPA Content Area -->
  <main id="app-root" class="main-content">
    ${content}
  </main>

  <!-- Footer Section -->
  <footer class="app-footer">
    <div class="footer-container">
      <p>&copy; 2026 Aether News Media Group. All rights reserved.</p>
      <p class="footer-subtext">Engineered for extreme performance and carbon-neutral distribution.</p>
    </div>
  </footer>
</body>
</html>`;
}

// Articles List View
function getArticlesListHtml() {
  const cardsHtml = articles.map(article => `
    <article class="article-card" data-testid="article-card-${article.id}">
      <div class="article-image-container">
        <img 
          src="${article.image}" 
          alt="${article.title}" 
          class="article-img" 
          loading="lazy"
          width="400"
          height="225"
        >
      </div>
      <div class="article-card-content">
        <span class="article-tag">${article.category || 'Science'}</span>
        <h3 class="article-card-title" data-testid="article-title-${article.id}">
          <a href="/article/${article.id}" data-testid="article-link-${article.id}">${article.title}</a>
        </h3>
        <p class="article-card-excerpt" data-testid="article-excerpt-${article.id}">
          ${article.excerpt}
        </p>
        <div class="article-meta">
          <span>By ${article.author}</span>
          <span>${article.date}</span>
        </div>
      </div>
    </article>
  `).join('');

  return `
    <div class="fade-in">
      <section class="search-section">
        <form class="search-form" id="search-form" action="/search" method="GET">
          <div class="search-input-wrapper">
            <input 
              type="text" 
              id="search-input" 
              name="q"
              data-testid="search-input" 
              class="search-input" 
              placeholder="Search articles, technology, science..." 
              aria-label="Search articles"
              required
            >
          </div>
          <button type="submit" id="search-button" data-testid="search-button" class="search-button">
            Search
          </button>
        </form>
      </section>
      
      <h2 style="margin-bottom: 1.5rem; font-family: var(--font-heading);">Latest Insights</h2>
      
      <div class="articles-grid" data-testid="articles-list">
        ${cardsHtml}
      </div>
    </div>
  `;
}

// Article Detail View
function getArticleDetailHtml(article) {
  if (!article) {
    return `
      <div class="detail-container fade-in">
        <div class="back-btn-wrapper">
          <a href="/articles" class="back-btn" data-testid="back-to-articles">Back to Articles</a>
        </div>
        <div class="no-results">
          <h3>Article Not Found</h3>
          <p>The requested article ID does not exist.</p>
        </div>
      </div>
    `;
  }

  const paragraphsHTML = article.content.split('\n\n').map(p => `<p>${p}</p>`).join('');

  return `
    <div class="detail-container fade-in">
      <div class="back-btn-wrapper">
        <a href="/articles" class="back-btn" data-testid="back-to-articles">Back to Articles</a>
      </div>
      <header class="detail-header">
        <span class="detail-tag">${article.category || 'Science'}</span>
        <h1 class="detail-title" data-testid="article-title">${article.title}</h1>
        <div class="detail-meta-row">
          <div>By <span class="detail-author" data-testid="article-author">${article.author}</span></div>
          <div data-testid="article-date">${article.date}</div>
        </div>
      </header>
      
      <div class="detail-featured-image-container">
        <img 
          src="${article.image}" 
          alt="${article.title}" 
          class="detail-img" 
          data-testid="article-featured-image"
          width="800"
          height="450"
        >
      </div>
      
      <article class="detail-body" data-testid="article-content">
        ${paragraphsHTML}
      </article>
    </div>
  `;
}

// Search Results View
function getSearchHtml(query, filteredArticles) {
  const cardsHtml = filteredArticles.map(article => `
    <article class="article-card" data-testid="article-card-${article.id}">
      <div class="article-image-container">
        <img 
          src="${article.image}" 
          alt="${article.title}" 
          class="article-img" 
          loading="lazy"
          width="400"
          height="225"
        >
      </div>
      <div class="article-card-content">
        <span class="article-tag">${article.category || 'Science'}</span>
        <h3 class="article-card-title" data-testid="article-title-${article.id}">
          <a href="/article/${article.id}" data-testid="article-link-${article.id}">${article.title}</a>
        </h3>
        <p class="article-card-excerpt" data-testid="article-excerpt-${article.id}">
          ${article.excerpt}
        </p>
        <div class="article-meta">
          <span>By ${article.author}</span>
          <span>${article.date}</span>
        </div>
      </div>
    </article>
  `).join('');

  const resultsListHtml = filteredArticles.length === 0 
    ? `<div class="no-results">
        <h3>No insights found</h3>
        <p>We couldn't find any articles matching your search query. Try searching for terms like 'Quantum', 'Mars', or 'Energy'.</p>
       </div>`
    : `<div class="articles-grid">${cardsHtml}</div>`;

  return `
    <div class="fade-in">
      <div class="back-btn-wrapper">
        <a href="/articles" class="back-btn">Back to Articles</a>
      </div>
      <header class="search-page-header">
        <h1 class="search-results-query">Search Results for: <span data-testid="search-query-display">"${escapeHtml(query)}"</span></h1>
        <div class="search-results-count" data-testid="results-count">${filteredArticles.length} results found</div>
      </header>
      <div data-testid="search-results-list">
        ${resultsListHtml}
      </div>
    </div>
  `;
}

function escapeHtml(unsafe) {
  return (unsafe || '')
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// --- Routes Definitions ---

// Articles List page
app.get('/articles', (req, res) => {
  const content = getArticlesListHtml();
  res.send(getLayout(content, 'Insights Archive'));
});

// Article Detail page
app.get('/article/:id', (req, res) => {
  const article = articles.find(a => a.id === req.params.id);
  const content = getArticleDetailHtml(article);
  const title = article ? article.title : 'Article Not Found';
  res.send(getLayout(content, title));
});

// Search page
app.get('/search', (req, res) => {
  const query = req.query.q || '';
  const cleanQuery = query.toLowerCase().trim();
  
  const filteredArticles = articles.filter(article => {
    return (
      article.title.toLowerCase().includes(cleanQuery) ||
      article.excerpt.toLowerCase().includes(cleanQuery) ||
      article.content.toLowerCase().includes(cleanQuery)
    );
  });
  
  const content = getSearchHtml(query, filteredArticles);
  res.send(getLayout(content, `Search Results for "${query}"`));
});

// Redirect root to /articles
app.get('/', (req, res) => {
  res.redirect('/articles');
});

// Fallback for any other path (redirect to articles)
app.use((req, res) => {
  res.redirect('/articles');
});

app.listen(PORT, () => {
  console.log(`Aether News server is running at http://localhost:${PORT}`);
});
