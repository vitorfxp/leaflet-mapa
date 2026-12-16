import { useEffect } from "react";
import { LeafletMap, TileLayer } from "leaflet";
import "leaflet/styles.css";

const Mapa = () => {
  useEffect(() => {
    const map = new LeafletMap("map").setView([51.505, -0.09], 13);

    new TileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    return () => map.remove();
  }, []);

  return <div id="map" style={{ height: "500px", width: "100%" }} />;
};

export default Mapa;
