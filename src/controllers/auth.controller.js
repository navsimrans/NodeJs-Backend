import * as auth from '../services/auth.service.js';

export async function signup(req, res) {
  const { user, accessToken, refreshToken } = await auth.signup(req.body);
  res.status(201).json({ user, accessToken, refreshToken });
}

export async function login(req, res) {
  const { user, accessToken, refreshToken } = await auth.login(req.body);
  res.json({ user, accessToken, refreshToken });
}

export async function me(req, res) {
  // req.user is set by requireAuth middleware
  res.json({ user: req.user });
}

export async function refresh(req, res) {
  const { refreshToken } = req.body || {};
  if (!refreshToken) {
    return res.status(400).json({ error: 'refreshToken is required' });
  }
  const { user, accessToken, refreshToken: newRefreshToken } = await auth.refresh(refreshToken);
  res.json({ user, accessToken, refreshToken: newRefreshToken });
}

export async function logout(req, res) {
  const { refreshToken } = req.body || {};
  if (refreshToken) auth.revokeRefresh(refreshToken);
  res.status(204).send();
}
