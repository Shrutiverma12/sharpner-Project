import express from 'express';
import studentRoutes from './routers/studentsRoutes.js';

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello world');
});

app.use('/students', studentRoutes);

app.listen(3000, () => {
  console.log('Sever is running on port', 3000);
});
