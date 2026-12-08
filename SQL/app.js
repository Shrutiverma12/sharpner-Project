import express from 'express';
import studentRoutes from './routers/studentsRoutes.js';
import busRoutes from './routers/busRoutes.js';
import userRoutes from './routers/userRoutes.js';
import bookingRoutes from './routers/bookingRoutes.js';
import courseRoutes from './routers/courseRoutes.js';
import db from './utils/db-connection.js';

import './models/index.js';

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello world');
});

app.use('/students', studentRoutes);
app.use('/buses', busRoutes);
app.use('/user', userRoutes);
app.use('/booking', bookingRoutes);
app.use('/courses', courseRoutes);

db.sync()
  .then(() => {
    app.listen(3000, () => {
      console.log('Sever is running on port', 3000);
    });
  })
  .catch((err) => {
    console.log(err);
  });
