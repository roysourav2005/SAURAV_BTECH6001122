import { asyncHandler } from '../utils/asyncHandler.js';
import { registerUser, loginUser } from '../services/authService.js';

export const register = asyncHandler(async (req, res) => {
  const userData = await registerUser(req.body);

  res.status(201).json({
    success: true,
    data: userData,
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const userData = await loginUser(email, password);

  res.status(200).json({
    success: true,
    data: userData,
  });
});

export const logout = asyncHandler(async (req, res) => {
  // Since we're using JWT tokens stored on the client, logout is handled on the client side
  // by removing the token. For server-side logout, you would need to implement token blacklisting.
  res.status(200).json({
    success: true,
    message: 'Logged out successfully',
  });
});
