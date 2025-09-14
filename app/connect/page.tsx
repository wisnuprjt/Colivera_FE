'use client';

import { useEffect, useState } from 'react';

export default function ConnectPage() {
  const [data, setData] = useState<any>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    const BASE = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
    fetch(`${BASE}/api/health`, { credentials: 'include' })
      .then(async (r) => (r.ok ? r.json() : Promise.reject(await r.text())))
      .then(setData)
      .catch((e) => setErr(String(e)));
  }, []);

  return (
    <main style={{ padding: 24, maxWidth: 720, margin: '0 auto' }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>
        FE ⇄ BE Connection Test
      </h1>
      {err && <p style={{ color: 'red' }}>Error: {err}</p>}
      {data ? (
        <pre
          style={{
            background: '#111',
            color: '#eee',
            padding: 16,
            borderRadius: 8,
            overflowX: 'auto',
          }}
        >
          {JSON.stringify(data, null, 2)}
        </pre>
      ) : (
        !err && <p>Checking…</p>
      )}
    </main>
  );
}
