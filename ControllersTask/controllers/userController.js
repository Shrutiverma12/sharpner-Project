import { sendErrorResponse } from '../utils/response.js';

export const getAllUsers = (req, res, next) => {
  const user = 'Shruti';
  if (!user) {
    return sendErrorResponse(res, {
      message: 'User not found',
      statusCode: 404,
    });
  }
  res.send('Feaching all users');
};

export const addUser = (req, res) => {
  const user = 'Shruti';
  if (!user) {
    return sendErrorResponse(res, {
      message: 'Name and email are required',
      statusCode: 400,
    });
  }
  res.send('Adding a new user');
};

export const getUserById = (req, res) => {
  const id = req.params.id;
  res.send('Featching user with ID', id);
};
