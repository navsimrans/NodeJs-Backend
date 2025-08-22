import { Router } from 'express';
import * as usersController from '../controllers/users.controller.js';
import asyncHandler from '../utils/asyncHandler.js';
import { validate } from '../middlewares/validate.js';
import {
  userCreateSchema,
  userUpdateSchema,
  idParamSchema,
} from '../validation/users.schema.js';

const router = Router();

// list
router.get('/', asyncHandler(usersController.list));

// create
router.post(
  '/',
  validate(userCreateSchema, 'body'),
  asyncHandler(usersController.create),
);

// read one
router.get(
  '/:id',
  validate(idParamSchema, 'params'),
  asyncHandler(usersController.getById),
);

// update
router.patch(
  '/:id',
  validate(idParamSchema, 'params'),
  validate(userUpdateSchema, 'body'),
  asyncHandler(usersController.update),
);

// delete
router.delete(
  '/:id',
  validate(idParamSchema, 'params'),
  asyncHandler(usersController.remove),
);

export default router;
