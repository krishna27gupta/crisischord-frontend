import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import './IndiaMap.css';

const markerIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconSize: [30, 45],
  iconAnchor: [15, 45],
  popupAnchor: [0, -40],
});

export default function IndiaMap({ disasterLocations }) {
  const indiaCenter = [22.5937, 78.9629]; // Center of India
  const zoom = 5;

  const validLocations = disasterLocations.filter(
    d => typeof d.lat === 'number' && typeof d.lng === 'number' && !isNaN(d.lat) && !isNaN(d.lng)
  );

  return (
    <div className="india-map-container">
      <div className="india-map-header">
        <h2>Disaster Map of India</h2>
        <p>Pinpointed locations of reported disasters across the country</p>
      </div>
      <MapContainer center={indiaCenter} zoom={zoom} className="styled-leaflet-map">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {validLocations.map((disaster) => (
          <Marker key={disaster.id} position={[disaster.lat, disaster.lng]} icon={markerIcon}>
            <Popup>
              <div className="popup-content">
                <div className={`popup-type popup-type-${disaster.type?.toLowerCase()}`}>{disaster.type?.toUpperCase()}</div>
                <div className="popup-location">📍 {disaster.location}</div>
                <div className={`popup-severity popup-severity-${disaster.severity}`}>Severity: {disaster.severity}</div>
                <div className="popup-date">🗓️ {disaster.date}</div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
