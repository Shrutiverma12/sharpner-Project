import express from 'express';
import studentRoutes from './routes/studentRoutes.js';
import courseRoutes from './routes/courseRoutes.js';

const app = express();

const PORT = 3000;

// Home route
app.get('/', (req, res) => {
  res.send('Welcome to the Student & Course Portal API!');
});

// Register routers
app.use('/students', studentRoutes);
app.use('/courses', courseRoutes);

// Custom 404 handler
app.use((req, res) => {
  res.status(404).send('Page not found');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
