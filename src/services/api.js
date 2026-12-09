const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.DEV ? 'http://localhost:8000' : '');

const ACCESS_TOKEN_KEY = 'pwanigo_access_token';
const REFRESH_TOKEN_KEY = 'pwanigo_refresh_token';

export function getAccessToken() {
  return localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function getRefreshToken() {
  return localStorage.getItem(REFRESH_TOKEN_KEY);
}

export function saveSession(tokens) {
  localStorage.setItem(ACCESS_TOKEN_KEY, tokens.access);
  localStorage.setItem(REFRESH_TOKEN_KEY, tokens.refresh);
}

export function clearSession() {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}

function getErrorMessage(data, fallback) {
  if (typeof data?.detail === 'string') return data.detail;
  if (typeof data === 'string') return data;
  if (data && typeof data === 'object') {
    const firstError = Object.values(data).flat(Infinity).find(
      (value) => typeof value === 'string'
    );
    if (firstError) return firstError;
  }
  return fallback;
}

async function readResponse(response) {
  if (response.status === 204) return null;
  try {
    return await response.json();
  } catch {
    return null;
  }
}

async function refreshAccessToken() {
  const refresh = getRefreshToken();
  if (!refresh) return null;

  const response = await fetch(`${API_BASE_URL}/auth/token/refresh/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refresh }),
  });
  const data = await readResponse(response);
  if (!response.ok || !data?.access) {
    clearSession();
    return null;
  }
  saveSession({ access: data.access, refresh: data.refresh || refresh });
  return data.access;
}

export async function apiRequest(
  path,
  { method = 'GET', body, auth = true, headers: extraHeaders = {} } = {}
) {
  const request = (accessToken) => {
    const headers = { ...extraHeaders };
    if (body !== undefined && !(body instanceof FormData)) {
      headers['Content-Type'] = 'application/json';
    }
    if (auth && accessToken) {
      headers.Authorization = `Bearer ${accessToken}`;
    }
    return fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      body:
        body === undefined
          ? undefined
          : body instanceof FormData
            ? body
            : JSON.stringify(body),
    });
  };

  let response = await request(auth ? getAccessToken() : null);
  if (
    response.status === 401 &&
    auth &&
    getRefreshToken() &&
    path !== '/auth/token/refresh/'
  ) {
    const accessToken = await refreshAccessToken();
    if (accessToken) response = await request(accessToken);
  }

  const data = await readResponse(response);
  if (!response.ok) {
    throw new Error(getErrorMessage(data, 'The request could not be completed.'));
  }
  return data;
}

export function getList(data) {
  if (Array.isArray(data)) return data;
  return Array.isArray(data?.results) ? data.results : [];
}
