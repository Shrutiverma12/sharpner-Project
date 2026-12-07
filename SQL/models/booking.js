import { Sequelize, DataTypes } from 'sequelize';
import sequelize from '../utils/db-connection.js';

const Booking = sequelize.define('Booking', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  },
  SeatNumber: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

export default Booking;
