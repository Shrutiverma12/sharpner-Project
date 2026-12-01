export const getAllUsers = (req, res) => {
  res.send('Feaching all users');
};

export const addUser = (req, res) => {
  res.send('Adding a new user');
};

export const getUserById = (req, res) => {
  const id = req.params.id;
  res.send('Featching user with ID', id);
};
