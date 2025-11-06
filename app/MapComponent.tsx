'use client';

import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { FeatureCollection } from 'geojson';

interface MapComponentProps {
  geoJsonData: FeatureCollection;
}

export default function MapComponent({ geoJsonData }: MapComponentProps) {
  const center: [number, number] = [32.4279, 53.6880];
  const zoom = 6;

  return (
    <div style={{ height: '100vh', width: '100%' }}>
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <GeoJSON
          data={geoJsonData}
          style={{
            color: '#2563eb',
            weight: 2,
            fillColor: '#3b82f6',
            fillOpacity: 0.3
          }}
          onEachFeature={(feature, layer) => {
            if (feature.properties) {
              const popupContent = `
                <div>
                  <h3><strong>${feature.properties.name_long || feature.properties.name}</strong></h3>
                  <p><strong>Capital:</strong> ${feature.properties.capital}</p>
                  <p><strong>Population:</strong> ${feature.properties.population?.toLocaleString()}</p>
                  <p><strong>Area:</strong> ${feature.properties.area_km2?.toLocaleString()} km²</p>
                </div>
              `;
              layer.bindPopup(popupContent);
            }
          }}
        />
      </MapContainer>
    </div>
  );
}
