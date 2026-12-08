import Booking from '../models/booking.js';

export const addBooking = async (req, res) => {
  try {
    const { seatNumber } = req.body;
    const booking = await Booking.create({
      SeatNumber: seatNumber,
    });
    return res.status(200).send(`Booking added successfully`);
  } catch (error) {
    console.log(error);
    return res.status(500).send(`Unable to add booking`);
  }
};
