import Courses from '../models/courses.js';
import Students from '../models/students.js';

export const addCourse = async (req, res) => {
  try {
    const { name } = req.body;
    const course = await Courses.create({
      name: name,
    });
    return res.status(201).json(course);
  } catch (error) {
    return res.status(500).json({ error: error.massage });
  }
};

export const addStudentsToCourses = async (req, res) => {
  try {
    const { studentId, courseIds } = req.body;
    const student = await Students.findByPk(studentId);
    const course = await Courses.findAll({
      where: {
        id: courseIds,
      },
    });
    await student.addCourse(course);
    const updatedStudent = await Students.findByPk(studentId, {
      include: Courses,
    });
    return res.status(200).json(updatedStudent);
  } catch (error) {
    return res.status(500).json({ error: error.massage });
  }
};
