import { Sequelize, DataTypes } from 'sequelize';
import sequelize from '../utils/db-connection.js';

const StudentCourses = sequelize.define('StudentCourses', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  },
});

export default StudentCourses;
