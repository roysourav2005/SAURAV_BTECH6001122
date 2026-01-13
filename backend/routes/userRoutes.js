import express from 'express';
import {
  getProfile,
  updateProfile,
  deleteProfile,
} from '../controllers/userController.js';
import { protect } from '../middlewares/authMiddleware.js';
import { validate, updateProfileValidator } from '../utils/validators.js';

const router = express.Router();

// All routes require authentication
router.use(protect);

router
  .route('/profile')
  .get(getProfile)
  .put(validate(updateProfileValidator), updateProfile)
  .delete(deleteProfile);

export default router;
