import db from '../utils/db-connection.js';
import Students from '../models/students.js';
import IdentityCard from '../models/identityCard.js';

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

export const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;

    const student = await Students.findByPk(id);

    if (!student) {
      return res.status(404).json({
        message: 'Student not found',
      });
    }

    return res.status(200).json({
      message: 'Student fetched successfully',
      student,
    });
  } catch (error) {
    console.log(error.message);

    return res.status(500).json({
      message: error.message,
    });
  }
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

export const addingValuesToStudentAndIdentityTable = async (req, res) => {
  try {
    const student = await Students.create(req.body.student);
    const idCard = await IdentityCard.create({
      ...req.body.IdentityCard,
      StudentId: student.id,
    });
    return res.status(201).json({ student, idCard });
  } catch (error) {
    console.log(error.message);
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
