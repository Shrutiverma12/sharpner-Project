import { Sequelize } from 'sequelize';

const sequelize = new Sequelize('testDB', 'root', 'Shruti123@', {
  host: 'localhost',
  dialect: 'mysql',
});

(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    console.log('Connection to the Database has been created');
  } catch (error) {
    console.log(error);
  }
})();

// export default sequelize;

// import mysql from 'mysql2';

// const connection = mysql.createConnection({
//   host: 'localhost',
//   user: 'root',
//   password: 'Shruti123@',
//   database: 'testDB',
//   port: 3306,
//   ssl: false,
//   allowPublicKeyRetrieval: true,
// });

// connection.connect((err) => {
//   if (err) {
//     console.log(err);
//     return;
//   }
//   console.log('Connection has been created');
//   const creationQuery = `create table IF NOT EXISTS Students(
//     id INT AUTO_INCREMENT PRIMARY KEY,
//     name VARCHAR(20),
//     email VARCHAR(50)
//   )`;
//   connection.execute(creationQuery, (err) => {
//     if (err) {
//       console.log(err);
//       connection.end();
//       return;
//     }
//     console.log('Table is created');
//   });

//   const createUserTable = `create table IF NOT EXISTS Users(
//       id INT AUTO_INCREMENT PRIMARY KEY,
//       name VARCHAR(20),
//       email VARCHAR(20)
//     )`;
//   connection.execute(createUserTable, (err) => {
//     if (err) {
//       console.log(err);
//       connection.end();
//       return;
//     }
//     console.log('User table is created');
//   });

//   const createBusesTable = `create table IF NOT EXISTS Buses(
//       id INT AUTO_INCREMENT PRIMARY KEY,
//       busNumber VARCHAR(20) NOT NULL,
//       totalSeats INT,
//       availableSeats INT
//     )`;

//   connection.execute(createBusesTable, (err) => {
//     if (err) {
//       console.log(err);
//       connection.end();
//       return;
//     }
//     console.log('Bus table is created');
//   });

//   const createBookingTable = `create table IF NOT EXISTS Booing(
//       id INT AUTO_INCREMENT PRIMARY KEY,
//       seatNumber VARCHAR(10)
//     )`;

//   connection.execute(createBookingTable, (err) => {
//     if (err) {
//       console.log(err);
//       connection.end();
//       return;
//     }
//     console.log('Booking table is created');
//   });

//   const createPaymentTable = `create table IF NOT EXISTS Payment(
//       id INT AUTO_INCREMENT PRIMARY KEY,
//       amountPaid INT,
//       paymentStatus VARCHAR(20)
//     )`;

//   connection.execute(createPaymentTable, (err) => {
//     if (err) {
//       console.log(err);
//       connection.end();
//       return;
//     }
//     console.log('Payment table is created');
//   });
// });

export default sequelize;
