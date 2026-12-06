import db from '../utils/db-connection.js';

export const getStudents = (req, res) => {
  const getQuery = `SELECT * FROM students`;
  db.execute(getQuery, (err, result) => {
    if (err) {
      console.log(err.message);
      return res.status(500).send(err.message);
    }
    return res.status(200).send({
      message: 'Student fetched successfully',
      students: result,
    });
  });
};

export const getStudentById = (req, res) => {
  const { id } = req.params;
  const getByIdQuery = `SELECT * FROM students Where id = ?`;
  db.execute(getByIdQuery, [id], (err, result) => {
    if (err) {
      console.log(err.message);
      return res.status(500).send(err.message);
    }
    return res.status(200).send({
      message: 'Student fetched successfully',
      student: result,
    });
  });
};

export const addEntries = (req, res) => {
  const { email, name } = req.body;
  const insertQuery = `INSERT INTO students(email,name) VALUE(?,?)`;
  db.execute(insertQuery, [email, name], (err) => {
    if (err) {
      console.log(err.message);
      res.status(500).send(err.message);
      db.end();
      return;
    }
    console.log('Value has been inserted');
  });
  res.status(200).send(`student with name ${name} successfully added`);
};

export const updateEntries = (req, res) => {
  const { id } = req.params;
  const { name } = req.body;
  const updateQuery = `UPDATE students SET name =? WHERE id=?`;
  db.execute(updateQuery, [name, id], (err, result) => {
    if (err) {
      console.log(err.message);
      res.status(500).send(err.message);
      db.end();
      return;
    }
    if (result.affectRows === 0) {
      res.status(404).send('Student not found');
      return;
    }
    res.status(200).send(`User has been updated`);
  });
};

export const deleteEntry = (req, res) => {
  const { id } = req.params;
  const deleteQuery = `DELETE FROM students WHERE id = ?`;
  db.execute(deleteQuery, [id], (err, result) => {
    if (err) {
      console.log(err.message);
      res.status(500).send(err.message);
    }
    if (result.affectedRows === 0) {
      res.status(404).send('Student not found');
      return;
    }
    res.status(200).send(`Student with ${id} is deleted successfully`);
  });
};
