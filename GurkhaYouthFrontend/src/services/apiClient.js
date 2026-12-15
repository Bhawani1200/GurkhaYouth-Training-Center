const axios = require('axios');

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:8080/api/v1';

const http = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000
});

function setAuthCookies(res, authData) {
  const isProd = process.env.NODE_ENV === 'production';
  res.cookie('gy_access_token', authData.accessToken, {
    httpOnly: true,
    sameSite: 'lax',
    secure: isProd,
    maxAge: 15 * 60 * 1000
  });
  res.cookie('gy_refresh_token', authData.refreshToken, {
    httpOnly: true,
    sameSite: 'lax',
    secure: isProd,
    maxAge: 7 * 24 * 60 * 60 * 1000
  });
}

function clearAuthCookies(res) {
  res.clearCookie('gy_access_token');
  res.clearCookie('gy_refresh_token');
}

async function adminRequest(req, res, config) {
  const accessToken = req.cookies?.gy_access_token;
  const refreshToken = req.cookies?.gy_refresh_token;

  const sendWithToken = (token) =>
    http({
      ...config,
      headers: {
        ...(config.headers || {}),
        Authorization: `Bearer ${token}`
      }
    });

  if (accessToken) {
    try {
      return await sendWithToken(accessToken);
    } catch (err) {
      if (err.response?.status !== 401 || !refreshToken) {
        throw err;
      }
    }
  }

  if (!refreshToken) {
    const unauthorized = new Error('Unauthorized');
    unauthorized.status = 401;
    throw unauthorized;
  }

  // Attempt transparent refresh token rotation
  const refreshResp = await http.post('/auth/refresh', { refreshToken });
  const authData = refreshResp.data.data;
  setAuthCookies(res, authData);
  return sendWithToken(authData.accessToken);
}

module.exports = {
  http,
  API_BASE_URL,
  setAuthCookies,
  clearAuthCookies,
  adminRequest
};
