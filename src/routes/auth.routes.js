import { Router } from 'express';
import { validate } from '../middlewares/validate.js';
import { signupSchema, loginSchema } from '../validation/auth.schema.js';
import * as authController from '../controllers/auth.controller.js';
import { requireAuth } from '../middlewares/auth.js';
import asyncHandler from '../utils/asyncHandler.js';

const router = Router();

router.post('/signup', validate(signupSchema, 'body'), asyncHandler(authController.signup));
router.post('/login', validate(loginSchema, 'body'), asyncHandler(authController.login));
router.post('/refresh', asyncHandler(authController.refresh));
router.get('/me', requireAuth, asyncHandler(authController.me));
router.post('/logout', asyncHandler(authController.logout));

export default router;
