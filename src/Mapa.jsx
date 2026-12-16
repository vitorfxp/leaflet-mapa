import { useEffect } from "react";
import { LeafletMap, Marker, TileLayer } from "leaflet";
import "leaflet/styles.css";

const Mapa = () => {
  useEffect(() => {
    const map = new LeafletMap("map").setView([51.505, -0.09], 13);

    new TileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    const marker = new Marker([51.5, -0.09]).addTo(map);
    marker.bindPopup("Isso é uma marcação numa cidade.").openPopup();

    return () => map.remove();
  }, []);

  return (
    <div
      id="map"
      style={{ height: "600px", width: "1600px", margin: "0 auto" }}
    />
  );
};

export default Mapa;
