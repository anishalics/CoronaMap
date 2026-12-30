const MIN_RADIUS = 3;
const MAX_RADIUS = 34;
// Moves the map when needed, so a popup never opens under the title box.
const TITLE_BOX_SPACE = [12, 110];

const map = L.map('map', { zoomControl: false, worldCopyJump: true }).setView([20, 0], 2);
L.control.zoom({ position: 'bottomleft' }).addTo(map);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    minZoom: 2,
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

// The circle's area grows with the number of cases.
function radiusFor(cases) {
    return Math.min(MAX_RADIUS, Math.max(MIN_RADIUS, Math.sqrt(cases) / 8));
}

function popupFor(place) {
    const popup = document.createElement('div');

    const title = document.createElement('strong');
    title.className = 'popup-title';
    title.textContent = `${place.name}, ${place.country}`;
    popup.append(title);

    const rows = [['Cases', place.infected], ['Recovered', place.recovered], ['Deaths', place.dead]];
    rows.filter(([, value]) => Number.isFinite(value)).forEach(([label, value]) => {
        const row = document.createElement('div');
        row.textContent = `${label}: ${value.toLocaleString('en')}`;
        popup.append(row);
    });

    return popup;
}

async function showCases() {
    const response = await fetch('data.json');
    if (!response.ok) {
        throw new Error(`data.json returned status ${response.status}`);
    }
    const { data } = await response.json();

    data.filter(place => place.infected > 0)
        // Draw the biggest circles first, so the small ones stay clickable on top.
        .sort((a, b) => b.infected - a.infected)
        .forEach(place => {
            L.circleMarker([place.latitude, place.longitude], {
                radius: radiusFor(place.infected),
                color: '#ff4d4d',
                weight: 1,
                fillColor: '#ff4d4d',
                fillOpacity: 0.45
            }).bindPopup(() => popupFor(place), { autoPanPaddingTopLeft: TITLE_BOX_SPACE }).addTo(map);
        });
}

showCases().catch(error => {
    console.error(error);
    document.getElementById('status').textContent = 'The case data could not be loaded. Please reload the page.';
});
