import express from 'express';

const router = express.Router();

// Demo courses data
const courses = [
  {
    id: 1,
    name: 'Frontend',
    description: 'HTML, CSS, JS, React',
  },
  {
    id: 2,
    name: 'Backend',
    description: 'Node.js, Express, MongoDB',
  },
];

// GET /courses - List all courses
router.get('/', (req, res) => {
  const courseNames = courses.map((course) => course.name);

  res.send(`Courses: ${courseNames.join(', ')}`);
});

// GET /courses/:id - Get course by ID
router.get('/:id', (req, res) => {
  const id = Number(req.params.id);

  const course = courses.find((course) => course.id === id);

  if (!course) {
    return res.status(404).send('Course not found');
  }

  res.send(`Course: ${course.name}, Description: ${course.description}`);
});

export default router;
