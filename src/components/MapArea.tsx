import {
  MapContainer,
  TileLayer,
  useMapEvents,
  Marker,
  Popup,
} from "react-leaflet";
import * as L from "leaflet";
import { useState } from "react";
import "leaflet/dist/leaflet.css";
import { fetchWeatherData } from "../utils/api";

import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const MapClickHandler = ({
  onClick,
}: {
  onClick: (lat: number, lon: number) => void;
}) => {
  useMapEvents({
    click(e: L.LeafletMouseEvent) {
      onClick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
};

export default function MapArea() {
  const [location, setLocation] = useState({ lat: 51.505, lon: -0.09 });
  const [weather, setWeather] = useState<any>(null);

  const handleClick = async (lat: number, lon: number) => {
    setLocation({ lat, lon });
    const data = await fetchWeatherData(lat, lon);
    setWeather(data);
  };

  return (
    <div className="w-full">
      <div className="w-full max-h-screen h-[45vh] xs:h-[50vh] sm:h-[55vh] md:h-[60vh]">

        <MapContainer
          center={[location.lat, location.lon]}
          zoom={13}
          minZoom={13}
          maxZoom={14}
          className="h-full w-full"
          scrollWheelZoom={false}
          doubleClickZoom={false}
          zoomControl={false}
          dragging={true}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <MapClickHandler onClick={handleClick} />
          <Marker position={[location.lat, location.lon]}>
            <Popup>Selected Location</Popup>
          </Marker>
        </MapContainer>
      </div>

      {weather && (
        <div className="mt-4 p-4 bg-white shadow rounded text-sm sm:text-base">
          <h2 className="text-lg font-bold mb-2">Weather Info</h2>
          <p>
            <strong>Temperature:</strong> {weather.main.temp}°C
          </p>
          <p>
            <strong>Weather:</strong> {weather.weather[0].description}
          </p>
          <p>
            <strong>Humidity:</strong> {weather.main.humidity}%
          </p>
        </div>
      )}
    </div>
  );
}
