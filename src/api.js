const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

export async function api(path, options = {}) {
  const token = localStorage.getItem('ani_token');
  const headers = new Headers(options.headers || {});
  if (token) headers.set('Authorization', `Bearer ${token}`);
  if (options.body && !(options.body instanceof FormData)) headers.set('Content-Type', 'application/json');

  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, { ...options, headers });
  } catch {
    throw new Error('Cannot connect to the backend. Make sure Spring Boot is running on port 8080.');
  }
  if (response.status === 204) return null;
  const contentType = response.headers.get('content-type') || '';
  const result = contentType.includes('application/json') ? await response.json() : await response.text();
  if (!response.ok) throw new Error(result?.message || result?.error || `Request failed (${response.status})`);
  return result;
}

export const saveSession = (data) => {
  localStorage.setItem('ani_token', data.token);
  localStorage.setItem('ani_user', JSON.stringify(data.user));
};
export const currentUser = () => {
  try { return JSON.parse(localStorage.getItem('ani_user') || 'null'); } catch { return null; }
};
export const clearSession = () => {
  localStorage.removeItem('ani_token');
  localStorage.removeItem('ani_user');
};
