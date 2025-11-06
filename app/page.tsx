'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const MapComponent = dynamic(() => import('./MapComponent'), {
  ssr: false,
  loading: () => <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading map...</div>
});

export default function Home() {
  const [geoJsonData, setGeoJsonData] = useState(null);

  useEffect(() => {
    fetch('/iran.geojson')
      .then(res => res.json())
      .then(data => setGeoJsonData(data))
      .catch(err => console.error('Error loading GeoJSON:', err));
  }, []);

  return (
    <main>
      {geoJsonData ? <MapComponent geoJsonData={geoJsonData} /> : <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading...</div>}
    </main>
  );
}
