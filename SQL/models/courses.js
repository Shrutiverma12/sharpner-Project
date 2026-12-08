import { Sequelize, DataTypes } from 'sequelize';
import sequelize from '../utils/db-connection.js';

const Courses = sequelize.define('Courses', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

export default Courses;
