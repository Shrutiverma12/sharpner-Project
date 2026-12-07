import User from '../models/users.js';
import db from '../utils/db-connection.js';
export const addUser = async (req, res) => {
  try {
    const { name, email } = req.body;
    const user = await User.create({
      name: name,
      email: email,
    });
    return res.status(201).send(`User with name ${name} is created`);
  } catch (error) {
    return res.status(500).send(`Unable to add data`);
  }
};

export const getUsers = async (req, res) => {
  try {
    const users = await User.findAll();
    if (!users) {
      return res.status(404).send('User table is empty');
    }
    return res.status(200).json({
      message: 'Users fetched successfully',
      users: users,
    });
  } catch (error) {
    return res.status(500).send(error.message);
  }
};
