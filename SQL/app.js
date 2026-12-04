import express from 'express';
import mysql from 'mysql2';

const app = express();
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Shruti123@',
  database: 'testDB',
  port: 3306,
  ssl: false,
  allowPublicKeyRetrieval: true,
});

connection.connect((err) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log('Connection has been created');
  const creationQuery = `create table Students(
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(20),
    email VARCHAR(20)
  )`;
  // connection.execute(creationQuery, (err) => {
  //   if (err) {
  //     console.log(err);
  //     connection.end();
  //     return;
  //   }
  //   console.log('Table is created');
  // });

  const createUserTable = `create table Users(
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(20),
    email VARCHAR(20)
  )`;
  // connection.execute(createUserTable, (err) => {
  //   if (err) {
  //     console.log(err);
  //     connection.end();
  //     return;
  //   }
  //   console.log('User table is created');
  // });

  const createBusesTable = `create table Buses(
    id INT AUTO_INCREMENT PRIMARY KEY,
    busNumber VARCHAR(20) NOT NULL,
    totalSeats INT,
    availableSeats INT
  )`;

  connection.execute(createBusesTable, (err) => {
    if (err) {
      console.log(err);
      connection.end();
      return;
    }
    console.log('Bus table is created');
  });

  const createBookingTable = `create table Booing(
    id INT AUTO_INCREMENT PRIMARY KEY,
    seatNumber VARCHAR(10)
  )`;

  connection.execute(createBookingTable, (err) => {
    if (err) {
      console.log(err);
      connection.end();
      return;
    }
    console.log('Booking table is created');
  });

  const createPaymentTable = `create table Payment(
    id INT AUTO_INCREMENT PRIMARY KEY,
    amountPaid INT,
    paymentStatus VARCHAR(20)
  )`;

  connection.execute(createPaymentTable, (err) => {
    if (err) {
      console.log(err);
      connection.end();
      return;
    }
    console.log('Payment table is created');
  });
});

app.get('/', (req, res) => {
  res.send('Hello world');
});

app.listen(3000, () => {
  console.log('Sever is running on port', 3000);
});
