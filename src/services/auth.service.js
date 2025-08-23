// src/services/auth.service.js
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import * as users from './users.service.js';
import {
  JWT_ACCESS_SECRET,
  JWT_REFRESH_SECRET,
  ACCESS_TOKEN_TTL,
  REFRESH_TOKEN_TTL,
} from '../config/env.js';

const revokedRefreshTokens = new Set();

function signAccessToken(user) {
  return jwt.sign(
    { sub: user.id, email: user.email, name: user.name },
    JWT_ACCESS_SECRET,
    { expiresIn: ACCESS_TOKEN_TTL },
  );
}

function signRefreshToken(user) {
  return jwt.sign({ sub: user.id }, JWT_REFRESH_SECRET, {
    expiresIn: REFRESH_TOKEN_TTL,
  });
}

export function verifyAccess(token) {
  return jwt.verify(token, JWT_ACCESS_SECRET);
}

export function verifyRefresh(token) {
  if (revokedRefreshTokens.has(token)) {
    const err = new Error('Refresh token revoked');
    err.status = 401;
    throw err;
  }
  return jwt.verify(token, JWT_REFRESH_SECRET);
}



export async function signup({ name, email, password }) {
  const passwordHash = await bcrypt.hash(password, 10);
  const newUser = await users.create({ name, email, passwordHash });
  const accessToken = signAccessToken(newUser);
  const refreshToken = signRefreshToken(newUser);
  return { user: newUser, accessToken, refreshToken };
}

export async function login({ email, password }) {
  const user = await users.findByEmail(email);
  if (!user) {
    const err = new Error('Invalid email or password');
    err.status = 401;
    throw err;
  }

  // we need the raw user with hash; fetch directly from service's internal list via helper:
  // since users.getById() sanitizes, we'll search again (simple approach for demo)
  const raw = await (async () => {
    const found = await users.findByEmail(email);
    return found;
  })();

  const ok = await bcrypt.compare(password, raw.passwordHash || '');
  if (!ok) {
    const err = new Error('Invalid email or password');
    err.status = 401;
    throw err;
  }

  const safeUser = await users.getById(raw.id); // sanitized copy
  const accessToken = signAccessToken(safeUser);
  const refreshToken = signRefreshToken(safeUser);
  return { user: safeUser, accessToken, refreshToken };
}

export async function refresh(refreshToken) {
  const payload = verifyRefresh(refreshToken);
  const user = await users.getById(payload.sub);
  const accessToken = signAccessToken(user);
  const newRefreshToken = signRefreshToken(user);
  // optionally revoke old refresh token to allow single-session rotation
  revokedRefreshTokens.add(refreshToken);
  return { user, accessToken, refreshToken: newRefreshToken };
}

export function revokeRefresh(refreshToken) {
  revokedRefreshTokens.add(refreshToken);
}
