import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

const sequelize = new Sequelize('testDB', 'root', 'Shruti123@', {
  host: 'localhost',
  dialect: 'mysql',
  dialectOptions: {
    ssl: false,
    allowPublicKeyRetrieval: true,
  },
});

(async () => {
  try {
    console.log('Connection to the Database has been created');
  } catch (error) {
    console.log(error);
  }
})();

export default sequelize;
//import { Sequelize } from 'sequelize';

// const sequelize = new Sequelize('testDB', 'root', 'Shruti123@', {
//   host: 'localhost',
//   dialect: 'mysql',
// });
