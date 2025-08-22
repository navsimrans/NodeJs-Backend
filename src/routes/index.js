import { Router } from 'express';

const router = Router();

// temporary demo route so router isn't empty
router.get('/', (req, res) => {
  res.json({ message: 'Welcome to API v1' });
});

export default router;
