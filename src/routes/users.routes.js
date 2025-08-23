import { Router } from 'express';
import * as usersController from '../controllers/users.controller.js';
import asyncHandler from '../utils/asyncHandler.js';
import { requireAuth } from '../middlewares/auth.js';

const router = Router();

router.get('/', requireAuth, asyncHandler(usersController.list));
router.post('/', requireAuth, asyncHandler(usersController.create));
router.get('/:id', requireAuth, asyncHandler(usersController.getById));
router.patch('/:id', requireAuth, asyncHandler(usersController.update));
router.delete('/:id', requireAuth, asyncHandler(usersController.remove));

export default router;
