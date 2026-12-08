import { Sequelize, DataTypes } from 'sequelize';
import sequelize from '../utils/db-connection.js';

const IdentityCard = sequelize.define('IdentityCard', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  },
  cardNo: {
    type: DataTypes.INTEGER,
    unique: true,
    allowNull: false,
  },
});

export default IdentityCard;
