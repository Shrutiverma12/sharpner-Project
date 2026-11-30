import express from 'express';

const router = express.Router();

// Demo students data
const students = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 3, name: 'Charlie' },
];

// GET /students - List all students
router.get('/', (req, res) => {
  const studentNames = students.map((student) => student.name);

  res.send(`Students: ${studentNames.join(', ')}`);
});

// GET /students/:id - Get student by ID
router.get('/:id', (req, res) => {
  const id = Number(req.params.id);

  const student = students.find((student) => student.id === id);

  if (!student) {
    return res.status(404).send('Student not found');
  }

  res.send(`Student: ${student.name}`);
});

export default router;
