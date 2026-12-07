import Buses from '../models/buses.js';
import { Op } from 'sequelize';

export const addBus = async (req, res) => {
  try {
    const { busNumber, totalSeats, availableSeats } = req.body;
    const bus = await Buses.create({
      busNumber: busNumber,
      totalSeats: totalSeats,
      availableSeats: availableSeats,
    });
    return res.status(200).send(`Bus added successfully`);
  } catch (error) {
    return res.status(500).send(`Unable to add bus`);
  }
};

export const availableSeat = async (req, res) => {
  try {
    const { seats } = req.params;
    const buses = await Buses.findAll({
      where: {
        availableSeats: {
          [Op.gt]: seats,
        },
      },
    });
    console.log(buses);

    if (!buses) {
      return res
        .status(404)
        .send(`Not any bus having more then ${seats} are available`);
    }
    return res.status(200).json({
      message: 'Buses fetched successfully',
      buses: buses,
    });
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({
      message: 'Unable to fetch buses',
    });
  }
};
