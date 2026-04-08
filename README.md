# European Space Network Atlas

A real-time web-based atlas providing comprehensive information about ESA member space agencies across Europe. Features an interactive map, searchable data table, and live deployment on GitHub Pages.

## 🎯 Features

- **Interactive Map**: Leaflet.js-powered map with markers for each ESA member space agency
- **Data Table**: Comprehensive directory with agency names, locations, addresses, and coordinates
- **Search & Filter**: Real-time search/filter across agency names, cities, and countries
- **Sortable Columns**: Click table headers to sort by agency name, city, country, or address
- **Responsive Design**: Mobile-friendly interface that works on all devices
- **Live Updates**: Last modified timestamp shows data freshness

## 📊 Data Included

The atlas includes information for:
- 25+ ESA member states
- Space agency headquarters with:
  - Official agency name
  - City and country location
  - Physical address
  - Precise latitude/longitude coordinates

## 🚀 Quick Start

### Local Development

1. **Clone or download the repository**
   ```bash
   cd /path/to/project
   ```

2. **Start a local server**
   
   **Option A: Using Python 3**
   ```bash
   python -m http.server 8000
   ```
   
   **Option B: Using Node.js (http-server)**
   ```bash
   npx http-server
   ```
   
   **Option C: Using PHP**
   ```bash
   php -S localhost:8000
   ```

3. **Open in browser**
   - Navigate to `http://localhost:8000`
   - The interactive map and data table should load immediately

### Project Structure

```
map/
├── index.html              # Main HTML page
├── css/
│   └── style.css          # Styling and responsive design
├── js/
│   └── app.js             # Application logic (map, table, search)
├── data/
│   └── agencies.json      # ESA agencies data
├── README.md              # This file
└── .github/
    └── copilot-instructions.md
```

## 🌐 Deployment on GitHub Pages

### Steps to Deploy:

1. **Create a GitHub repository** (if you haven't already)
   ```bash
   git init
   git add .
   git commit -m "Initial commit: European Space Network Atlas"
   git remote add origin https://github.com/YOUR_USERNAME/european-space-atlas.git
   git branch -M main
   git push -u origin main
   ```

2. **Enable GitHub Pages**
   - Go to your repository settings
   - Scroll to "Pages" section
   - Under "Source", select `main` branch
   - Click "Save"
   - Your site will be live at `https://YOUR_USERNAME.github.io/european-space-atlas/`

3. **Verify Deployment**
   - The atlas should be accessible within 1-2 minutes
   - GitHub Pages automatically serves `index.html`

### Custom Domain (Optional)

If you have a custom domain:
1. Add a `CNAME` file to the root with your domain name
2. Update your domain's DNS settings to point to GitHub Pages
3. Enable HTTPS in repository settings

## 🗺️ Map Features

- **Zoom Controls**: Use mouse wheel or zoom buttons
- **Pan**: Click and drag to move around
- **Markers**: Click any marker to see agency details
- **Popup Info**: Full address and coordinates displayed
- **Responsive**: Map adapts to screen size

## 📋 Table Features

- **Search Box**: Filter agencies in real-time
- **Sortable Columns**: Click headers (Name, City, Country, Address)
- **Record Count**: View number of matching results
- **Click to Map**: Click any row to navigate to that marker
- **Responsive**: Table works on mobile with horizontal scroll

## 🔧 Technologies Used

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Mapping**: Leaflet.js v1.9.4
- **Map Tiles**: OpenStreetMap (Mapnik)
- **Hosting**: GitHub Pages
- **Data Format**: JSON

## 📝 Adding or Updating Data

Edit `data/agencies.json` with this structure:

```json
{
  "name": "Agency Name",
  "city": "City",
  "country": "Country",
  "address": "Full Address",
  "latitude": 50.1234,
  "longitude": 10.5678
}
```

Changes will automatically reflect:
1. On the interactive map (new marker)
2. In the data table (new row)
3. In search/filter functionality

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## ⚙️ Performance Notes

- **Load Time**: < 2 seconds typical
- **Data Size**: ~15KB (agencies.json)
- **Map Tiles**: Lazy-loaded by Leaflet.js
- **No Backend Required**: Fully static site

## 🔒 Security

- **No sensitive data**: Only public information
- **No tracking**: No analytics or cookies
- **HTTPS by default**: GitHub Pages provides SSL/TLS
- **Open source**: Code is visible and verifiable

## 🐛 Troubleshooting

### Map not loading?
- Check browser console for errors (F12)
- Ensure network connectivity for map tiles
- Verify `data/agencies.json` path is correct

### Table not showing data?
- Confirm JSON file is in `data/` folder
- Check JSON syntax: use https://jsonlint.com/
- Clear browser cache and reload

### GitHub Pages not updating?
- Wait 2-5 minutes after push
- Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)
- Check repository settings for correct branch

## 📄 License

This project is open source and available for educational and non-commercial use.

## 🤝 Contributing

To contribute updates:
1. Update `data/agencies.json` with accurate information
2. Test locally before committing
3. Push changes to trigger automatic deployment

## 📧 Contact & Support

For questions about:
- **Data accuracy**: Verify on official ESA member websites
- **Technical issues**: Check browser console for error messages
- **Features**: Improvements welcome via GitHub

---

**Last Updated**: 2026-04-08  
**Status**: ✅ Live on GitHub Pages
