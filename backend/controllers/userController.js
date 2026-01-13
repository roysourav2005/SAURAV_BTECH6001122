import { asyncHandler } from '../utils/asyncHandler.js';
import {
  updateUserProfile,
  deleteUserAccount,
  getUserProfile,
} from '../services/userService.js';

export const getProfile = asyncHandler(async (req, res) => {
  const user = await getUserProfile(req.user._id);

  res.status(200).json({
    success: true,
    data: user,
  });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const user = await updateUserProfile(req.user._id, req.body);

  res.status(200).json({
    success: true,
    data: user,
  });
});

export const deleteProfile = asyncHandler(async (req, res) => {
  await deleteUserAccount(req.user._id);

  res.status(200).json({
    success: true,
    message: 'User account deleted successfully',
  });
});
