# DevForge - Free Developer Tools

<p align="center">
  <img src="assets/Logo.png" alt="DevForge Logo" width="80" height="80">
</p>

<p align="center">
  <strong>A collection of free, fast, and privacy-focused developer tools.</strong>
</p>

<p align="center">
  <a href="https://devareayt.in">Live Site</a> •
  <a href="https://www.youtube.com/@DevArea">YouTube</a> •
  <a href="https://epsingh.in">Developer</a>
</p>

---

## 🚀 Features

### Developer Tools

| Tool | Description |
|------|-------------|
| **JSON Formatter** | Format, validate, and beautify JSON with syntax highlighting and tree view |
| **Regex Tester** | Real-time regex testing with match highlighting and common patterns |
| **JWT Decoder** | Decode and inspect JWT tokens, view claims and expiration |
| **CSS Clamp Generator** | Generate responsive CSS clamp() values for fluid typography |
| **Color Palette Extractor** | Extract color palettes from images with CSS/HEX/RGB output |
| **Minify/Beautify** | Compress or beautify HTML, CSS, JavaScript, and JSON |

### Key Highlights

- 🔒 **Privacy First** - All processing happens in your browser. No data sent to servers.
- ⚡ **Lightning Fast** - Instant results with no loading or wait times.
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile.
- 🌙 **Dark Theme** - Easy on the eyes with a modern dark interface.
- 📦 **PWA Support** - Install as a desktop/mobile app for offline use.
- 🔍 **SEO Optimized** - Complete with structured data, sitemaps, and meta tags.

---

## 🛠️ Tech Stack

- **Frontend**: Vanilla HTML5, CSS3, JavaScript (ES6+)
- **Styling**: CSS Custom Properties (CSS Variables)
- **PWA**: Service Worker with cache-first strategy
- **No Dependencies**: Pure vanilla implementation, no frameworks

---

## 📁 Project Structure

```
DevTools/
├── assets/                     # Static assets
│   ├── Logo.png               # Main logo
│   ├── favicon.ico            # Favicon
│   └── og-image.png           # Open Graph image
├── css/
│   └── styles.css             # Global styles
├── js/
│   └── common.js              # Shared JavaScript utilities
├── tools/                      # Developer tools
│   ├── json-formatter/
│   ├── regex-tester/
│   ├── jwt-decoder/
│   ├── css-clamp-generator/
│   ├── color-palette-extractor/
│   └── minify-beautify/
├── blog/                       # Blog articles
│   ├── how-to-format-json-online/
│   ├── regex-cheat-sheet/
│   ├── jwt-token-explained/
│   ├── css-clamp-typography/
│   └── minify-vs-beautify/
├── compare/                    # Alternative comparison pages
│   ├── jsonlint-alternative/
│   ├── regex101-alternative/
│   ├── jwt-io-alternative/
│   └── cssminifier-alternative/
├── about/                      # About page
├── contact/                    # Contact page
├── developer/                  # Developer info page
├── privacy/                    # Privacy policy
├── terms/                      # Terms of service
├── index.html                  # Homepage
├── sitemap.xml                 # XML sitemap
├── robots.txt                  # Robots configuration
├── manifest.json               # PWA manifest
├── sw.js                       # Service worker
└── README.md                   # This file
```

---

## 🚀 Getting Started

### Prerequisites

- Any modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (for development)

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/devforge.git
   cd devforge
   ```

2. **Start a local server**
   
   Using Python:
   ```bash
   python -m http.server 8000
   ```
   
   Using Node.js (http-server):
   ```bash
   npx http-server -p 8000
   ```
   
   Using VS Code:
   - Install "Live Server" extension
   - Right-click `index.html` → "Open with Live Server"

3. **Open in browser**
   ```
   http://localhost:8000
   ```

---

## 📝 Adding New Tools

1. Create a new folder in `/tools/`:
   ```
   tools/your-tool-name/
   └── index.html
   ```

2. Use the existing tool pages as templates

3. Add the tool to:
   - Homepage (`index.html`) in the tools grid
   - Footer navigation (all pages)
   - Sitemap (`sitemap.xml`)
   - PWA shortcuts (`manifest.json`) if it's a primary tool

---

## 🌐 Deployment

### Static Hosting

This is a static site that can be deployed to any static hosting provider:

- **Netlify**: Drag and drop the folder or connect Git
- **Vercel**: Import from Git repository
- **GitHub Pages**: Push to `gh-pages` branch
- **Cloudflare Pages**: Connect Git repository

### Production Checklist

- [ ] Update all URLs to production domain
- [ ] Generate and verify sitemap.xml
- [ ] Test robots.txt accessibility
- [ ] Verify PWA manifest icons exist
- [ ] Test service worker caching
- [ ] Check Open Graph images load correctly
- [ ] Submit sitemap to Google Search Console
- [ ] Verify structured data with Google's testing tool

---

## 🔧 Configuration

### PWA Settings

Edit `manifest.json` to customize:
- App name and description
- Theme colors
- Icons (generate all sizes)
- Shortcuts to main tools

### Service Worker

Edit `sw.js` to modify:
- Cache name (update version on changes)
- Cached assets list
- Caching strategy

### CSS Variables

Main theme colors in `css/styles.css`:
```css
:root {
    --primary: #3b82f6;
    --bg-dark: #0f172a;
    --bg-card: #1e293b;
    --text-primary: #f8fafc;
    --text-secondary: #94a3b8;
}
```

---

## 📊 SEO Features

- **Structured Data**: JSON-LD for WebApplication and Article schemas
- **Open Graph**: Full OG tags for social sharing
- **Twitter Cards**: Optimized Twitter meta tags
- **Sitemap**: Complete XML sitemap with priorities
- **Canonical URLs**: Proper canonical tags on all pages
- **Semantic HTML**: Accessible, semantic markup throughout

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👨‍💻 Developer

**EP Singh**

- 🌐 Portfolio: [epsingh.in](https://epsingh.in)
- 📺 YouTube: [DevArea](https://www.youtube.com/@DevArea)
- 🔧 Project: [DevForge](https://devareayt.in)

---

## 🙏 Acknowledgments

- Icons by various open-source icon libraries
- Inspired by the developer community's need for fast, privacy-focused tools

---

<p align="center">
  Made with ❤️ by <a href="https://epsingh.in">EP Singh</a> / <a href="https://www.youtube.com/@DevArea">DevArea</a>
</p>
