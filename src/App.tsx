import React, { useEffect, useRef, useState } from "react";
import {
  MapContainer,
  TileLayer,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-draw/dist/leaflet.draw.css";
import "leaflet-draw";
import { fetchWeatherData } from "./utils/api";
import './app.css';

import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import DataSourceSidebar from "./components/DataSourceSidebar";

const evaluateRule = (operator: string, value: number, ruleValue: number) => {
  switch (operator) {
    case "<": return value < ruleValue;
    case "<=": return value <= ruleValue;
    case ">": return value > ruleValue;
    case ">=": return value >= ruleValue;
    case "=": return value === ruleValue;
    default: return false;
  }
};

const TimeSlider = ({
  min, max, range, onChange, labels,
}: {
  min: number;
  max: number;
  range: [number, number];
  onChange: (range: [number, number]) => void;
  labels: string[];
}) => {
  const handleStartChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newStart = Math.min(Number(e.target.value), range[1]);
    onChange([newStart, range[1]]);
  };

  const handleEndChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newEnd = Math.max(Number(e.target.value), range[0]);
    onChange([range[0], newEnd]);
  };

  return (
    <div className="w-full space-y-2">
      <div className="flex gap-4">
        <input type="range" min={min} max={max} value={range[0]} onChange={handleStartChange} className="w-full accent-blue-500" />
        <input type="range" min={min} max={max} value={range[1]} onChange={handleEndChange} className="w-full accent-blue-500" />
      </div>
      <div className="flex justify-between text-xs text-gray-500">
        {labels.map((label, index) => (
          <span key={index}>{label}</span>
        ))}
      </div>
    </div>
  );
};

const PolygonDrawer = ({
  onPolygonComplete,
  onPolygonDelete,
}: {
  onPolygonComplete: (layer: any, lat: number, lon: number) => void;
  onPolygonDelete: () => void;
}) => {
  const map = useMap();
  const drawnItemsRef = useRef(new L.FeatureGroup());

  useEffect(() => {
    const drawnItems = drawnItemsRef.current;
    map.addLayer(drawnItems);

    const drawControl = new L.Control.Draw({
      draw: {
        polygon: {},
        polyline: false,
        rectangle: false,
        circle: false,
        marker: false,
        circlemarker: false,
      },
      edit: {
        featureGroup: drawnItems,
        remove: true,
      },
    });

    map.addControl(drawControl);

    map.on(L.Draw.Event.CREATED, async (e: any) => {
      const layer = e.layer;
      drawnItems.addLayer(layer);

      const latlngs = layer.getLatLngs()[0];
      let latSum = 0, lngSum = 0;
      latlngs.forEach((point: any) => {
        latSum += point.lat;
        lngSum += point.lng;
      });

      const avgLat = latSum / latlngs.length;
      const avgLng = lngSum / latlngs.length;

      onPolygonComplete(layer, avgLat, avgLng);
    });

    map.on(L.Draw.Event.DELETED, () => {
      onPolygonDelete();
    });

    return () => {
      map.removeControl(drawControl);
      map.removeLayer(drawnItems);
    };
  }, [map, onPolygonComplete, onPolygonDelete]);

  return null;
};

const App = () => {
  const [weatherDataList, setWeatherDataList] = useState<any[]>([]);
  const [range, setRange] = useState<[number, number]>([0, 9]);
  const [selectedField, setSelectedField] = useState("temperature_2m");

  const [colorRules, setColorRules] = useState([
    { operator: "<", value: 10, color: "blue" },
    { operator: ">=", value: 10, color: "green" },
    { operator: ">", value: 25, color: "red" },
  ]);

  const selectedTime = range[0];

  const handlePolygonComplete = async (polygon: any, lat: number, lon: number) => {
    try {
      const data = await fetchWeatherData(lat, lon);
      setWeatherDataList((prev) => [...prev, { polygon, data, lat, lon }]);
      setRange([0, 9]);
    } catch (error) {
      console.error("Weather fetch failed", error);
    }
  };

  const handlePolygonDelete = () => {
    setWeatherDataList([]);
  };

  useEffect(() => {
    weatherDataList.forEach(({ polygon, data }) => {
      const value = data?.hourly?.[selectedField]?.[selectedTime];
      let matchedColor = "gray";
      for (const rule of colorRules) {
        if (evaluateRule(rule.operator, value, rule.value)) {
          matchedColor = rule.color;
          break;
        }
      }

      polygon.setStyle({
        color: matchedColor,
        fillColor: matchedColor,
        fillOpacity: 0.5,
        weight: 2,
      });
    });
  }, [weatherDataList, selectedField, colorRules, selectedTime]);

  const currentWeather = weatherDataList[weatherDataList.length - 1]?.data;
  const graphData =
    currentWeather?.hourly?.temperature_2m?.map((temp: number, index: number) => ({
      time: `H${index}`,
      value: temp,
    })) || [];

  const filteredData = graphData.slice(range[0], range[1] + 1);

  return (
    <div className="flex flex-col md:flex-row h-screen w-screen overflow-hidden font-sans bg-gray-50">
      
      {/* Map */}
      <div className="flex-1 relative h-[50vh] md:h-full z-0">
        <MapContainer center={[20.5937, 78.9629]} zoom={5} className="h-full w-full z-0">
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap contributors"
          />
          <PolygonDrawer
            onPolygonComplete={handlePolygonComplete}
            onPolygonDelete={handlePolygonDelete}
          />
        </MapContainer>
      </div>

      {/* Sidebar */}
      <div className="w-full md:w-[400px] p-6 bg-white shadow-2xl z-10 overflow-y-auto h-[50vh] md:h-full">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">🌤 Weather Dashboard</h2>

        <DataSourceSidebar
          selectedField={selectedField}
          setSelectedField={setSelectedField}
          colorRules={colorRules}
          setColorRules={setColorRules}
        />

        {currentWeather ? (
          <div className="space-y-6">
            <div className="bg-gray-100 p-4 rounded-xl text-sm text-gray-800 shadow-sm">
              <p><span className="font-semibold">Latitude:</span> {currentWeather.latitude}</p>
              <p><span className="font-semibold">Longitude:</span> {currentWeather.longitude}</p>
              <p><span className="font-semibold">Timezone:</span> {currentWeather.timezone}</p>
            </div>

            <div className="bg-white rounded-xl shadow p-4">
              <h3 className="text-md font-semibold text-gray-700 mb-2">Hourly Temperature</h3>
              <div className="w-full h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={filteredData}>
                    <Line type="monotone" dataKey="value" stroke="#4F46E5" strokeWidth={2} />
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow p-4">
              <h4 className="text-sm font-semibold text-gray-700 mb-2">Time Range</h4>
              <TimeSlider
                min={0}
                max={graphData.length - 1}
                range={range}
                onChange={setRange}
                labels={graphData.slice(range[0], range[1] + 1).map((d: any) => d.time)}
              />
              <div className="mt-2 text-xs text-gray-500">
                <span className="mr-4">Start: {graphData[range[0]]?.time}</span>
                <span>End: {graphData[range[1]]?.time}</span>
              </div>
            </div>
          </div>
        ) : (
          <p className="text-gray-500 mt-6 text-sm">
            🗺 Draw a polygon on the map to load weather data.
          </p>
        )}
      </div>
    </div>
  );
};

export default App;
