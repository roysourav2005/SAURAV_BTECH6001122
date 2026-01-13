import express from 'express';
import {
  register,
  login,
  logout,
} from '../controllers/authController.js';
import { protect } from '../middlewares/authMiddleware.js';
import {
  validate,
  registerValidator,
  loginValidator,
} from '../utils/validators.js';

const router = express.Router();

router.post('/register', validate(registerValidator), register);
router.post('/login', validate(loginValidator), login);
router.post('/logout', protect, logout);

export default router;
