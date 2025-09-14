const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';

export async function health() {
  const res = await fetch(`${BASE_URL}/api/health`, {
    // credentials: 'include' disiapkan dari awal biar nanti Sanctum gampang
    credentials: 'include',
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Health check failed: ${res.status} ${text}`);
  }
  return res.json();
}
