# Copilot Instructions - European Space Network Atlas

## Project Overview

This is a static web application providing a real-time atlas of European space agencies with:
- Interactive Leaflet.js map with agency markers
- Searchable data table with agency information
- GitHub Pages deployment
- No backend required

## Development Guidelines

### File Structure
```
map/
├── index.html              # Main entry point
├── css/style.css          # Responsive styling
├── js/app.js              # Application logic
├── data/agencies.json     # Agency data
└── README.md              # Deployment guide
```

### Technologies
- **Frontend**: Vanilla JavaScript (ES6+)
- **Mapping**: Leaflet.js 1.9.4
- **Map Tiles**: OpenStreetMap
- **Styling**: CSS3 with CSS variables
- **Hosting**: GitHub Pages (static files only)

### When Modifying Code

#### Data Updates (agencies.json)
- Format: Valid JSON array of agency objects
- Required fields: name, city, country, address, latitude, longitude
- Latitude/longitude should be precise to 4+ decimal places
- Changes auto-reflect in map and table

#### JavaScript (app.js)
- Use modern vanilla JS (no frameworks)
- Maintain search/filter functionality
- Keep Leaflet.js map integration intact
- Preserve table sorting capability
- Add XSS protection (escapeHtml function exists)

#### Styling (style.css)
- Mobile-first responsive design
- CSS variables for theming
- Max viewport width: 1400px
- Media breakpoints: 1024px, 768px, 480px
- Maintain accessibility standards

#### HTML (index.html)
- Keep Leaflet.js CDN links current
- Maintain semantic structure
- IDs: #map, #agenciesTable, #searchInput, #tableBody
- No breaking changes to DOM structure

### Common Tasks

**Add a new agency:**
1. Edit data/agencies.json
2. Add object with all required fields
3. Reload page - marker and row appear automatically

**Fix styling on mobile:**
1. Edit css/style.css
2. Check @media queries
3. Test at different viewport sizes

**Update map appearance:**
1. Edit app.js initializeMap() function
2. Only modify map layers, not Leaflet API calls
3. Test in browser

**Improve table functionality:**
1. Edit js/app.js table functions
2. Maintain existing sorting/search behavior
3. Preserve table row click-to-map feature

### Deployment Notes

- Static site only (HTML, CSS, JS, JSON)
- No build process needed
- No database or backend
- GitHub Pages deploys automatically
- .nojekyll file disables Jekyll processing
- Changes live within 1-2 minutes of push

### Performance Considerations

- Leaflet.js is already minified via CDN
- Keep agencies.json under 100KB
- No external API calls (data is local)
- Search filtering is client-side (fast)

### Testing Before Deployment

1. Test locally: `python -m http.server 8000`
2. Verify map loads at http://localhost:8000
3. Check table populates with data
4. Test search/filter
5. Test table sorting
6. Check responsive design (resize window)
7. Click markers and table rows
8. Verify coordinates are accurate

### Security Notes

- No user auth required
- No sensitive data stored
- XSS protection included (escapeHtml)
- HTTPS enforced by GitHub Pages
- No third-party trackers

### Relevant Code Patterns

**Loading data:**
```javascript
fetch('data/agencies.json')
  .then(r => r.json())
  .then(data => { /* process */ })
```

**Adding map markers:**
```javascript
L.marker([lat, lng]).bindPopup(content).addTo(map)
```

**Populating table:**
```javascript
data.forEach(item => {
  const row = document.createElement('tr')
  // populate cell content
})
```

## When to Ask for Help

- Unclear if a change breaks existing features
- Need help with Leaflet.js API
- Questions about GitHub Pages deployment
- Performance optimization advice
- Browser compatibility questions
