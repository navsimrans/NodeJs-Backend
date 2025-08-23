import { Router } from 'express';
import usersRouter from './users.routes.js';
import authRouter from './auth.routes.js';

const router = Router();

router.get('/', (req, res) => {
  res.json({ message: 'Welcome to API v1' });
});

router.use('/auth', authRouter);
router.use('/users', usersRouter);

export default router;

