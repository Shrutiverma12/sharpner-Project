import { Sequelize, DataTypes } from 'sequelize';
import sequelize from '../utils/db-connection.js';

const Payment = sequelize.define('Payment', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  },
  amountPaid: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  paymentStatus: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

export default Payment;
