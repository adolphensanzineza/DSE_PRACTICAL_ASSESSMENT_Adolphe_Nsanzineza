import ParkingRecord from '../models/parkingRecord.js';
import Vehicle from '../models/vehicle.js';

export const recordEntry = (req, res) => {
  const { vehicle_id } = req.body;
  const entry_time = new Date().toISOString();

  if (!vehicle_id) {
    return res.status(400).json({ message: 'Vehicle ID is required' });
  }

  // Check if vehicle exists
  Vehicle.findById(vehicle_id, (err, vehicle) => {
    if (err) {
      return res.status(500).json({ message: 'Database error', error: err.message });
    }
    if (!vehicle) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }

    ParkingRecord.create({ vehicle_id, entry_time }, (err, record) => {
      if (err) {
        return res.status(500).json({ message: 'Error recording entry', error: err.message });
      }
      res.status(201).json({ message: 'Entry recorded successfully', record });
    });
  });
};

export const recordExit = (req, res) => {
  const { parking_id } = req.body;
  const exit_time = new Date().toISOString();

  if (!parking_id) {
    return res.status(400).json({ message: 'Parking ID is required' });
  }

  ParkingRecord.updateExit(parking_id, exit_time, (err, result) => {
    if (err) {
      return res.status(500).json({ message: 'Error recording exit', error: err.message });
    }
    if (result.changes === 0) {
      return res.status(404).json({ message: 'Parking record not found or already exited' });
    }
    res.json({ message: 'Exit recorded successfully' });
  });
};

export const getParkingHistory = (req, res) => {
  const user_id = req.user.user_id;
  const isAdmin = req.user.role === 'admin';

  if (isAdmin) {
    ParkingRecord.getAll((err, records) => {
      if (err) {
        return res.status(500).json({ message: 'Database error', error: err.message });
      }
      res.json({ records });
    });
  } else {
    ParkingRecord.getByUserId(user_id, (err, records) => {
      if (err) {
        return res.status(500).json({ message: 'Database error', error: err.message });
      }
      res.json({ records });
    });
  }
};

export const getParkedVehicles = (req, res) => {
  ParkingRecord.getParkedVehicles((err, vehicles) => {
    if (err) {
      return res.status(500).json({ message: 'Database error', error: err.message });
    }
    res.json({ vehicles });
  });
};

export const getDailyReport = (req, res) => {
  const { date } = req.query;

  if (!date) {
    return res.status(400).json({ message: 'Date is required (YYYY-MM-DD)' });
  }

  ParkingRecord.getDailyReport(date, (err, report) => {
    if (err) {
      return res.status(500).json({ message: 'Database error', error: err.message });
    }
    res.json({ report });
  });
};

export const getMonthlyReport = (req, res) => {
  const { year, month } = req.query;

  if (!year || !month) {
    return res.status(400).json({ message: 'Year and month are required' });
  }

  ParkingRecord.getMonthlyReport(year, month, (err, report) => {
    if (err) {
      return res.status(500).json({ message: 'Database error', error: err.message });
    }
    res.json({ report });
  });
};
