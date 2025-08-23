let USERS = [];
let idCounter = 1;

function sanitize(user) {
  // never expose passwordHash in responses
  const { passwordHash, ...safe } = user;
  return safe;
}

export async function list() {
  return USERS.map(sanitize);
}

export async function create(data) {
  // enforce unique email if provided
  if (data.email) {
    const exists = USERS.some((u) => u.email && u.email.toLowerCase() === data.email.toLowerCase());
    if (exists) {
      const err = new Error('Email already in use');
      err.status = 409;
      throw err;
    }
  }

  const user = {
    id: String(idCounter++),
    name: data.name ?? 'Anonymous',
    email: data.email ?? null,
    passwordHash: data.passwordHash ?? undefined, // stored internally if provided
    createdAt: new Date().toISOString(),
  };
  USERS.push(user);
  return sanitize(user);
}

export async function getById(id) {
  const user = USERS.find((u) => u.id === String(id));
  if (!user) {
    const err = new Error('User not found');
    err.status = 404;
    throw err;
  }
  return sanitize(user);
}

export async function update(id, patch) {
  const idx = USERS.findIndex((u) => u.id === String(id));
  if (idx === -1) {
    const err = new Error('User not found');
    err.status = 404;
    throw err;
  }

  // prevent email conflicts on update
  if (patch.email) {
    const conflict = USERS.some(
      (u) => u.id !== String(id) && u.email && u.email.toLowerCase() === patch.email.toLowerCase(),
    );
    if (conflict) {
      const err = new Error('Email already in use');
      err.status = 409;
      throw err;
    }
  }

  USERS[idx] = { ...USERS[idx], ...patch, id: String(id) };
  return sanitize(USERS[idx]);
}

export async function remove(id) {
  const idx = USERS.findIndex((u) => u.id === String(id));
  if (idx === -1) {
    const err = new Error('User not found');
    err.status = 404;
    throw err;
  }
  USERS.splice(idx, 1);
}

export async function findByEmail(email) {
  return USERS.find((u) => u.email && u.email.toLowerCase() === String(email).toLowerCase()) || null;
}
