import db from '../utils/db-connection.js';
export const addUser = (req, res) => {
  const { name, email } = req.body;
  const insertQuery = `
    INSERT INTO Users (name, email)
    VALUES (?, ?)
  `;

  db.execute(insertQuery, [name, email], (err, results) => {
    if (err) {
      console.log(err.message);
      return res.status(500).send(err.message);
    }

    return res.status(201).json({
      message: 'User added successfully',
      userId: results.insertId,
    });
  });
};

export const getUsers = (req, res) => {
  const selectQuery = `SELECT * FROM Users`;

  db.execute(selectQuery, (err, results) => {
    if (err) {
      console.log(err.message);
      return res.status(500).send(err.message);
    }

    return res.status(200).json({
      message: 'Users fetched successfully',
      users: results,
    });
  });
};
