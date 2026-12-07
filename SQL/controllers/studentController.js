import db from '../utils/db-connection.js';
import Students from '../models/students.js';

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

export const addEntries = async (req, res) => {
  try {
    const { email, name } = req.body;
    const student = await Students.create({
      email: email,
      name: name,
    });
    return res.status(201).send(`User with name ${name} is created`);
  } catch (error) {
    return res.status(500).send(`Unable to add data`);
  }
};

export const updateEntries = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    const student = await Students.findByPk(id);
    if (!student) {
      return res.status(404).send(`User is not found`);
    }
    student.name = name;
    await student.save();
    return res.status(200).send(`User has been updated`);
  } catch (error) {
    return res.status(500).send(`Unable to update data`);
  }
};

export const deleteEntry = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await Students.destroy({
      where: {
        id: id,
      },
    });
    if (!student) {
      return res.status(404).send(`User is not found`);
    }
    return res.status(200).send(`User is deleted`);
  } catch (error) {
    console.log(error);
    return res.status(500).send(`Unable to delete data`);
  }
};
