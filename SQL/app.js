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

  connection.execute(creationQuery, (err) => {
    if (err) {
      console.log(err);
      connection.end();
      return;
    }
    console.log('Table is created');
  });
});

app.get('/', (req, res) => {
  res.send('Hello world');
});

app.listen(3000, () => {
  console.log('Sever is running on port', 3000);
});
