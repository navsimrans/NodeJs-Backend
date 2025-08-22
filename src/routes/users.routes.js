import { Router } from 'express';
import * as usersController from '../controllers/users.controller.js';
import asyncHandler from '../utils/asyncHandler.js';

const router = Router();

router.get('/', asyncHandler(usersController.list));
router.post('/', asyncHandler(usersController.create));
router.get('/:id', asyncHandler(usersController.getById));
router.patch('/:id', asyncHandler(usersController.update));
router.delete('/:id', asyncHandler(usersController.remove));

export default router;
