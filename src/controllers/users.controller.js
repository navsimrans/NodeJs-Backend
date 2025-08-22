import * as usersService from '../services/users.service.js';

export async function list(req, res) {
  const users = await usersService.list();
  res.json(users);
}

export async function create(req, res) {
  const user = await usersService.create(req.body);
  res.status(201).json(user);
}

export async function getById(req, res) {
  const user = await usersService.getById(req.params.id);
  res.json(user);
}

export async function update(req, res) {
  const user = await usersService.update(req.params.id, req.body);
  res.json(user);
}

export async function remove(req, res) {
  await usersService.remove(req.params.id);
  res.status(204).send();
}
