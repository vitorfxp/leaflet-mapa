import {LeafletMap, TileLayer} from 'leaflet';

const mapa = document.querySelector("#map")

const map = new LeafletMap(mapa, {
    center: [-8.7612, -63.9004],
    zoom: 8
}); 

new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);