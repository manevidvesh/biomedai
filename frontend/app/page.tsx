'use client';

import { useEffect, useState } from 'react';

export default function Home() {
  const [status, setStatus] = useState('loading...');

  useEffect(() => {
    fetch('https://biomedai.onrender.com/health')
      .then((res) => res.json())
      .then((data) => setStatus(data.status))
      .catch(() => setStatus('failed to reach backend'));
  }, []);

  return (
    <main style={{ padding: '2rem' }}>
      <h1>BioMedAI</h1>
      <p>Backend status: {status}</p>
    </main>
  );
}