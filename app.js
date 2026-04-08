// =============================================
// European Space Network Atlas - Main Application
// =============================================

let agenciesData = [];
let map = null;
let markers = [];
let currentSortCol = null;
let currentSortDesc = false;

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    console.log('Initializing European Space Network Atlas...');
    initializeMap();
    loadAgenciesData();
    setupEventListeners();
    updateLastModified();
});

// =============================================
// Map Initialization
// =============================================
function initializeMap() {
    map = L.map('map').setView([54.5260, 15.2551], 4); // Center on Europe

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
    }).addTo(map);

    console.log('Map initialized successfully');
}

// =============================================
// Load Agencies Data
// =============================================
function loadAgenciesData() {
    const tableBody = document.getElementById('tableBody');
    tableBody.innerHTML = '<tr><td colspan="6" class="loading">Loading agencies data...</td></tr>';

    fetch('data/agencies.json')
        .then(response => {
            if (!response.ok) throw new Error('Failed to load data');
            return response.json();
        })
        .then(data => {
            agenciesData = data;
            console.log(`Loaded ${agenciesData.length} agencies`);
            populateTable(agenciesData);
            addMarkersToMap(agenciesData);
            updateRecordCount(agenciesData.length);
        })
        .catch(error => {
            console.error('Error loading data:', error);
            tableBody.innerHTML = `<tr><td colspan="6" class="error">Error loading data: ${error.message}</td></tr>`;
        });
}

// =============================================
// Populate Data Table
// =============================================
function populateTable(data) {
    const tableBody = document.getElementById('tableBody');
    tableBody.innerHTML = '';

    if (data.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: var(--text-gray); padding: 2rem;">No agencies found matching your search.</td></tr>';
        return;
    }

    data.forEach(agency => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${escapeHtml(agency.name)}</td>
            <td>${escapeHtml(agency.city)}</td>
            <td>${escapeHtml(agency.country)}</td>
            <td>${escapeHtml(agency.address)}</td>
            <td>${agency.latitude.toFixed(4)}</td>
            <td>${agency.longitude.toFixed(4)}</td>
        `;
        row.addEventListener('click', () => {
            highlightMarker(agency);
            smoothScroll(map._container);
        });
        tableBody.appendChild(row);
    });
}

// =============================================
// Add Markers to Map
// =============================================
function addMarkersToMap(data) {
    // Clear existing markers
    markers.forEach(marker => map.removeLayer(marker));
    markers = [];

    data.forEach(agency => {
        const marker = L.marker([agency.latitude, agency.longitude], {
            title: agency.name,
        }).addTo(map);

        // Create popup content
        const popupContent = `
            <div style="min-width: 250px;">
                <h3>${escapeHtml(agency.name)}</h3>
                <p><strong>Country:</strong> ${escapeHtml(agency.country)}</p>
                <p><strong>City:</strong> ${escapeHtml(agency.city)}</p>
                <p><strong>Address:</strong> ${escapeHtml(agency.address)}</p>
                <p>
                    <strong>Coordinates:</strong><br>
                    Lat: ${agency.latitude.toFixed(6)}<br>
                    Lng: ${agency.longitude.toFixed(6)}
                </p>
            </div>
        `;

        marker.bindPopup(popupContent);
        marker.agencyData = agency;
        markers.push(marker);
    });

    console.log(`Added ${markers.length} markers to map`);
}

// =============================================
// Highlight Marker on Table Click
// =============================================
function highlightMarker(agency) {
    map.setView([agency.latitude, agency.longitude], 10);
    
    // Find and open the corresponding marker
    const marker = markers.find(m => 
        m.agencyData.latitude === agency.latitude && 
        m.agencyData.longitude === agency.longitude
    );
    
    if (marker) {
        marker.openPopup();
    }
}

// =============================================
// Setup Event Listeners
// =============================================
function setupEventListeners() {
    // Search/Filter functionality
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filtered = agenciesData.filter(agency => {
            return (
                agency.name.toLowerCase().includes(searchTerm) ||
                agency.city.toLowerCase().includes(searchTerm) ||
                agency.country.toLowerCase().includes(searchTerm) ||
                agency.address.toLowerCase().includes(searchTerm)
            );
        });
        populateTable(filtered);
        addMarkersToMap(filtered);
        updateRecordCount(filtered.length);
    });

    // Table header sorting
    document.querySelectorAll('th[data-sortable="true"]').forEach((header, index) => {
        header.addEventListener('click', () => {
            sortTable(index);
        });
    });
}

// =============================================
// Sort Table
// =============================================
function sortTable(columnIndex) {
    const columnNames = ['name', 'city', 'country', 'address'];
    const columnName = columnNames[columnIndex];

    if (currentSortCol === columnIndex) {
        currentSortDesc = !currentSortDesc;
    } else {
        currentSortDesc = false;
        currentSortCol = columnIndex;
    }

    const sorted = [...agenciesData].sort((a, b) => {
        let aVal = a[columnName].toString().toLowerCase();
        let bVal = b[columnName].toString().toLowerCase();

        if (currentSortDesc) {
            return bVal.localeCompare(aVal);
        } else {
            return aVal.localeCompare(bVal);
        }
    });

    populateTable(sorted);
}

// =============================================
// Update Record Count
// =============================================
function updateRecordCount(count) {
    const recordCount = document.getElementById('recordCount');
    recordCount.textContent = `${count} record${count !== 1 ? 's' : ''}`;
}

// =============================================
// Update Last Modified Timestamp
// =============================================
function updateLastModified() {
    const lastUpdated = document.getElementById('lastUpdated');
    const now = new Date();
    const options = {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZone: 'UTC'
    };
    lastUpdated.textContent = now.toLocaleString('en-US', options) + ' UTC';
}

// =============================================
// Utility: Escape HTML
// =============================================
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// =============================================
// Utility: Smooth Scroll
// =============================================
function smoothScroll(element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
