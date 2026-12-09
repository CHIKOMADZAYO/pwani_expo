import { apiRequest, clearSession, getRefreshToken, saveSession } from './api.js';

export async function registerAccount({ email, password, firstName = '', lastName = '' }) {
  await apiRequest(
    '/auth/register/',
    {
      method: 'POST',
      auth: false,
      body: {
        email: email.trim(),
        password,
        first_name: firstName.trim(),
        last_name: lastName.trim(),
      },
    }
  );
  return login(email, password);
}

export async function login(email, password) {
  const tokens = await apiRequest('/auth/login/', {
    method: 'POST',
    auth: false,
    body: { email: email.trim(), password },
  });
  saveSession(tokens);
  return getCurrentUser();
}

export async function getCurrentUser() {
  if (!getRefreshToken()) return null;
  try {
    const user = await apiRequest('/auth/profile/');
    return {
      ...user,
      displayName: user.display_name,
    };
  } catch (error) {
    if (error.message === 'Given token not valid for any token type') {
      clearSession();
      return null;
    }
    throw error;
  }
}

export async function logout() {
  const refresh = getRefreshToken();
  try {
    if (refresh) {
      await apiRequest('/auth/logout/', {
        method: 'POST',
        body: { refresh },
      });
    }
  } finally {
    clearSession();
  }
}
