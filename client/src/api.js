
const BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

async function getCsrfToken() {
  const res = await fetch(`${BASE}/auth/csrf`, {
    credentials: 'include'
  });

  if (!res.ok) {
    throw new Error('Could not obtain security token');
  }

  const data = await res.json();
  return data.token;
}

export async function api(path, options = {}) {
  const method = (options.method || 'GET').toUpperCase();

  const headers = {
    'Content-Type': 'application/json',
    ...options.headers
  };

  if (!['GET', 'HEAD', 'OPTIONS'].includes(method)) {
    headers['X-XSRF-TOKEN'] = await getCsrfToken();
  }

  const res = await fetch(BASE + path, {
    ...options,
    method,
    credentials: 'include',
    headers,
    body: options.body
      ? JSON.stringify(options.body)
      : undefined
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `Request failed (${res.status})`);
  }

  return res.status === 204 ? null : res.json();
}
