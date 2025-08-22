import { Router } from 'express';
import usersRouter from './users.routes.js';

const router = Router();

// optional welcome route
router.get('/', (req, res) => {
  res.json({ message: 'Welcome to API v1' });
});

// mount feature routers
router.use('/users', usersRouter);

export default router;
