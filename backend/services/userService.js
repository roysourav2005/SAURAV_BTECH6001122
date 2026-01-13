import User from '../models/User.js';
import { ErrorResponse } from '../utils/errorResponse.js';
import Task from '../models/Task.js';

export const updateUserProfile = async (userId, updateData) => {
  // Check if email is being updated and if it's already taken
  if (updateData.email) {
    const emailExists = await User.findOne({
      email: updateData.email,
      _id: { $ne: userId },
    });

    if (emailExists) {
      throw new ErrorResponse('Email already in use', 400);
    }
  }

  const user = await User.findByIdAndUpdate(userId, updateData, {
    new: true,
    runValidators: true,
  }).select('-password');

  if (!user) {
    throw new ErrorResponse('User not found', 404);
  }

  return user;
};

export const deleteUserAccount = async (userId) => {
  // Delete all tasks associated with the user
  await Task.deleteMany({ user: userId });

  // Delete user account
  const user = await User.findByIdAndDelete(userId);

  if (!user) {
    throw new ErrorResponse('User not found', 404);
  }

  return user;
};

export const getUserProfile = async (userId) => {
  const user = await User.findById(userId).select('-password');

  if (!user) {
    throw new ErrorResponse('User not found', 404);
  }

  return user;
};
