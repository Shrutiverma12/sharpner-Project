export const sendErrorResponse = (res, err) => {
  let statusCode = err.statusCode;
  let messasge = err.messasge;

  return res.status(statusCode).json({
    messasge: 'User not found',
    status: false,
  });
};
