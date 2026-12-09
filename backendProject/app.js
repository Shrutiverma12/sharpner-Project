import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

import sequelize from './config/db.js';
import './models/associations.js';

import postRoute from './routes/postRoute.js';
import commentRoute from './routes/commentRoute.js';

dotenv.config();

const app = express();

app.use(
  cors({
    origin: 'http://127.0.0.1:5500',
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend files
app.use(express.static('public'));

// API routes
app.use('/api/posts', postRoute);
app.use('/api/comments', commentRoute);

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connected');

    await sequelize.sync();
    console.log('Tables created successfully');

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.log('Server error:', error);
  }
};

startServer();
