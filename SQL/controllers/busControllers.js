import db from '../utils/db-connection.js';

export const addBus = (req, res) => {
  const { busNumber, totalSeats, availableSeats } = req.body;
  const addBusQuery = `INSERT INTO Buses(busNumber, totalSeats, availableSeats) VALUES(?,?,?)`;
  db.execute(
    addBusQuery,
    [busNumber, totalSeats, availableSeats],
    (err, result) => {
      if (err) {
        console.log(err.message);
        res.status(500).send(err.message);
        db.end();
        return;
      }
      console.log('Values has been inserted');
      res.status(200).send(`Bus with ${busNumber} added successfully`);
    },
  );
};

export const availableSeat = (req, res) => {
  const { seats } = req.params;
  const searchQuery = `SELECT * FROM Buses WHERE availableSeats>?`;
  db.execute(searchQuery, [seats], (err, result) => {
    if (err) {
      console.log(err.message);
      res.status(500).send(err.message);
      db.end();
      return;
    }
    console.log('Values fetched successfully');
    res.status(200).json({
      message: 'Buses fetched successfully',
      buses: result,
    });
  });
};
