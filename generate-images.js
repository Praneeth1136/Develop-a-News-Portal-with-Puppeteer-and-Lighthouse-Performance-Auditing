// generate-images.js
const fs = require('fs');
const path = require('path');

const imagesDir = path.join(__dirname, 'public', 'images');

// Ensure the public/images directory exists
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
}

// Topics mapping to create unique themes for each SVG
const themes = [
  { id: "1", title: "Quantum Computing", primary: "#00e5ff", secondary: "#bd00ff", shape: "circle" },
  { id: "2", title: "Mars Exploration", primary: "#ff5722", secondary: "#ff9800", shape: "polygon" },
  { id: "3", title: "Liquid Metal Grid", primary: "#4caf50", secondary: "#00e5ff", shape: "rect" },
  { id: "4", title: "Medical AI", primary: "#2196f3", secondary: "#e91e63", shape: "cross" },
  { id: "5", title: "Mariana Deep Vents", primary: "#00bcd4", secondary: "#3f51b5", shape: "waves" },
  { id: "6", title: "Solid-State EVs", primary: "#00e5ff", secondary: "#8bc34a", shape: "circle" },
  { id: "7", title: "Quantum Decryption", primary: "#9c27b0", secondary: "#e91e63", shape: "matrix" },
  { id: "8", title: "Fusion Energy", primary: "#ffeb3b", secondary: "#ff5722", shape: "sun" },
  { id: "9", title: "Gene Editing", primary: "#e91e63", secondary: "#9c27b0", shape: "dna" },
  { id: "10", title: "Vertical Farming", primary: "#4caf50", secondary: "#ffeb3b", shape: "leaf" },
  { id: "11", title: "Smart City IoT", primary: "#2196f3", secondary: "#00e5ff", shape: "grid" },
  { id: "12", title: "6G Infrastructure", primary: "#3f51b5", secondary: "#00bcd4", shape: "antenna" },
  { id: "13", title: "Nanotech Water", primary: "#00e5ff", secondary: "#2196f3", shape: "droplet" },
  { id: "14", title: "Asteroid Mining", primary: "#9e9e9e", secondary: "#ff9800", shape: "asteroid" },
  { id: "15", title: "Virtual Reality", primary: "#e91e63", secondary: "#00e5ff", shape: "goggles" },
  { id: "16", title: "Superconductors", primary: "#00bcd4", secondary: "#bd00ff", shape: "magnet" },
  { id: "17", title: "Drone Delivery", primary: "#4caf50", secondary: "#2196f3", shape: "drone" },
  { id: "18", title: "Bioplastics Solution", primary: "#8bc34a", secondary: "#00e5ff", shape: "recycle" },
  { id: "19", title: "Brain-Computer Interfaces", primary: "#bd00ff", secondary: "#2196f3", shape: "brain" },
  { id: "20", title: "Space Tourism", primary: "#ffeb3b", secondary: "#bd00ff", shape: "rocket" }
];

function generateSVG(theme) {
  const { id, title, primary, secondary, shape } = theme;
  
  // Choose an abstract shape rendering based on config
  let shapeSVG = '';
  if (shape === 'circle') {
    shapeSVG = `<circle cx="400" cy="225" r="120" fill="url(#grad-${id})" opacity="0.8" filter="url(#glow)"/>`;
  } else if (shape === 'polygon') {
    shapeSVG = `<polygon points="400,80 520,300 280,300" fill="url(#grad-${id})" opacity="0.8" filter="url(#glow)"/>`;
  } else if (shape === 'rect') {
    shapeSVG = `<rect x="280" y="105" width="240" height="240" rx="20" fill="url(#grad-${id})" opacity="0.8" filter="url(#glow)"/>`;
  } else if (shape === 'cross') {
    shapeSVG = `
      <rect x="365" y="80" width="70" height="290" rx="10" fill="url(#grad-${id})" opacity="0.8" filter="url(#glow)"/>
      <rect x="255" y="190" width="290" height="70" rx="10" fill="url(#grad-${id})" opacity="0.8" filter="url(#glow)"/>
    `;
  } else if (shape === 'waves') {
    shapeSVG = `
      <path d="M 150 225 Q 275 125 400 225 T 650 225" fill="none" stroke="url(#grad-${id})" stroke-width="20" stroke-linecap="round" filter="url(#glow)"/>
      <path d="M 150 275 Q 275 175 400 275 T 650 275" fill="none" stroke="url(#grad-${id})" stroke-width="12" stroke-linecap="round" opacity="0.6"/>
    `;
  } else if (shape === 'sun') {
    shapeSVG = `
      <circle cx="400" cy="225" r="90" fill="url(#grad-${id})" filter="url(#glow)"/>
      <circle cx="400" cy="225" r="120" fill="none" stroke="${primary}" stroke-width="4" stroke-dasharray="10 15"/>
    `;
  } else if (shape === 'leaf' || shape === 'recycle') {
    shapeSVG = `
      <path d="M 400 100 C 480 160 480 280 400 350 C 320 280 320 160 400 100 Z" fill="url(#grad-${id})" filter="url(#glow)"/>
    `;
  } else if (shape === 'grid') {
    shapeSVG = `
      <rect x="250" y="75" width="300" height="300" rx="15" fill="none" stroke="url(#grad-${id})" stroke-width="4"/>
      <line x1="350" y1="75" x2="350" y2="375" stroke="${primary}" stroke-width="2" stroke-dasharray="5 5"/>
      <line x1="450" y1="75" x2="450" y2="375" stroke="${primary}" stroke-width="2" stroke-dasharray="5 5"/>
      <line x1="250" y1="175" x2="550" y2="175" stroke="${secondary}" stroke-width="2" stroke-dasharray="5 5"/>
      <line x1="250" y1="275" x2="550" y2="275" stroke="${secondary}" stroke-width="2" stroke-dasharray="5 5"/>
    `;
  } else {
    // Default abstract geometry
    shapeSVG = `
      <circle cx="350" cy="200" r="100" fill="url(#grad-${id})" opacity="0.75" filter="url(#glow)"/>
      <circle cx="450" cy="250" r="80" fill="${secondary}" opacity="0.5" filter="url(#glow)"/>
    `;
  }

  const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="800" height="450" viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Background Gradient -->
    <linearGradient id="bg-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0a0c16"/>
      <stop offset="100%" stop-color="#14172a"/>
    </linearGradient>
    
    <!-- Theme Gradient -->
    <linearGradient id="grad-${id}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${primary}"/>
      <stop offset="100%" stop-color="${secondary}"/>
    </linearGradient>
    
    <!-- Glow filter for premium neon aesthetics -->
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="15" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>
  
  <!-- Solid background -->
  <rect width="100%" height="100%" fill="url(#bg-grad)"/>
  
  <!-- Tech-style Grid Overlay -->
  <path d="M 0,45 L 800,45 M 0,90 L 800,90 M 0,135 L 800,135 M 0,180 L 800,180 M 0,225 L 800,225 M 0,270 L 800,270 M 0,315 L 800,315 M 0,360 L 800,360 M 0,405 L 800,405" fill="none" stroke="#ffffff" stroke-width="1" opacity="0.03"/>
  <path d="M 80,0 L 80,450 M 160,0 L 160,450 M 240,0 L 240,450 M 320,0 L 320,450 M 400,0 L 400,450 M 480,0 L 480,450 M 560,0 L 560,450 M 640,0 L 640,450 M 720,0 L 720,450" fill="none" stroke="#ffffff" stroke-width="1" opacity="0.03"/>
  
  <!-- Decorative Abstract Shape -->
  <g transform="translate(0, 0)">
    ${shapeSVG}
  </g>
  
  <!-- Overlay Dark Vignette -->
  <rect width="100%" height="100%" fill="none" stroke="#ffffff" stroke-width="1" opacity="0.05"/>
  
  <!-- Text Label -->
  <text x="50" y="380" font-family="'Space Grotesk', sans-serif" font-size="36" font-weight="bold" fill="#ffffff" letter-spacing="-0.02em">${title}</text>
  <text x="50" y="410" font-family="'Outfit', sans-serif" font-size="16" font-weight="600" fill="${primary}" letter-spacing="0.1em" text-transform="uppercase">AETHER INSIGHTS • PART ${id}</text>
</svg>
`;

  fs.writeFileSync(path.join(imagesDir, `article-${id}.svg`), svgContent);
}

themes.forEach(generateSVG);
console.log("Successfully generated 20 premium article SVGs in public/images/");
