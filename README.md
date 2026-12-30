# CoronaMap

A world map of COVID-19 cases in late March 2020. Each red circle is a country or region, and bigger circles mean more cases. Click a circle to see cases, recoveries and deaths.

**Live demo:** https://anishalics.github.io/CoronaMap/

The numbers come from `data.json`, a snapshot from 27 March 2020. They are not updated.

## Built with

- HTML, CSS and JavaScript
- [Leaflet](https://leafletjs.com/) for the map
- [OpenStreetMap](https://www.openstreetmap.org/copyright) for the map tiles

## Run it locally

The page loads `data.json`, so it needs a small web server:

```bash
python -m http.server 8080
```

Then open http://localhost:8080.
