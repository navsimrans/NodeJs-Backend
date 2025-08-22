let USERS = [];
let idCounter = 1;

export async function list() {
  return USERS;
}

export async function create(data) {
  const user = {
    id: String(idCounter++),
    name: data.name ?? 'Anonymous',
    email: data.email ?? null,
    createdAt: new Date().toISOString(),
  };
  USERS.push(user);
  return user;
}

export async function getById(id) {
  const user = USERS.find((u) => u.id === String(id));
  if (!user) {
    const err = new Error('User not found');
    err.status = 404;
    throw err;
  }
  return user;
}

export async function update(id, patch) {
  const idx = USERS.findIndex((u) => u.id === String(id));
  if (idx === -1) {
    const err = new Error('User not found');
    err.status = 404;
    throw err;
  }
  USERS[idx] = { ...USERS[idx], ...patch, id: String(id) };
  return USERS[idx];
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
