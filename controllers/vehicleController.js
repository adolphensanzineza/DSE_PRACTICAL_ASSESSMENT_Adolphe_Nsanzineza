import Vehicle from '../models/vehicle.js';

export const createVehicle = (req, res) => {
  const { plate_number, vehicle_type } = req.body;
  const user_id = req.user.user_id;

  if (!plate_number) {
    return res.status(400).json({ message: 'Plate number is required' });
  }

  Vehicle.create({ user_id, plate_number, vehicle_type }, (err, vehicle) => {
    if (err) {
      if (err.message.includes('UNIQUE constraint failed')) {
        return res.status(409).json({ message: 'Plate number already exists' });
      }
      return res.status(500).json({ message: 'Error creating vehicle', error: err.message });
    }
    res.status(201).json({ message: 'Vehicle created successfully', vehicle });
  });
};

export const getAllVehicles = (req, res) => {
  const isAdmin = req.user.role === 'admin';

  if (isAdmin) {
    Vehicle.getAll((err, vehicles) => {
      if (err) {
        return res.status(500).json({ message: 'Database error', error: err.message });
      }
      res.json({ vehicles });
    });
  } else {
    const user_id = req.user.user_id;
    Vehicle.findByUserId(user_id, (err, vehicles) => {
      if (err) {
        return res.status(500).json({ message: 'Database error', error: err.message });
      }
      res.json({ vehicles });
    });
  }
};

export const getVehicleById = (req, res) => {
  const { vehicle_id } = req.params;
  const user_id = req.user.user_id;
  const isAdmin = req.user.role === 'admin';

  Vehicle.findById(vehicle_id, (err, vehicle) => {
    if (err) {
      return res.status(500).json({ message: 'Database error', error: err.message });
    }
    if (!vehicle) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }
    if (!isAdmin && vehicle.user_id !== user_id) {
      return res.status(403).json({ message: 'Access denied' });
    }
    res.json({ vehicle });
  });
};

export const updateVehicle = (req, res) => {
  const { vehicle_id } = req.params;
  const { plate_number, vehicle_type } = req.body;
  const user_id = req.user.user_id;
  const isAdmin = req.user.role === 'admin';

  if (!plate_number) {
    return res.status(400).json({ message: 'Plate number is required' });
  }

  // First check if vehicle exists and user has permission
  Vehicle.findById(vehicle_id, (err, vehicle) => {
    if (err) {
      return res.status(500).json({ message: 'Database error', error: err.message });
    }
    if (!vehicle) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }
    if (!isAdmin && vehicle.user_id !== user_id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    Vehicle.update(vehicle_id, { plate_number, vehicle_type }, (err, result) => {
      if (err) {
        if (err.message.includes('UNIQUE constraint failed')) {
          return res.status(409).json({ message: 'Plate number already exists' });
        }
        return res.status(500).json({ message: 'Error updating vehicle', error: err.message });
      }
      if (result.changes === 0) {
        return res.status(404).json({ message: 'Vehicle not found' });
      }
      res.json({ message: 'Vehicle updated successfully' });
    });
  });
};

export const deleteVehicle = (req, res) => {
  const { vehicle_id } = req.params;
  const user_id = req.user.user_id;
  const isAdmin = req.user.role === 'admin';

  // First check if vehicle exists and user has permission
  Vehicle.findById(vehicle_id, (err, vehicle) => {
    if (err) {
      return res.status(500).json({ message: 'Database error', error: err.message });
    }
    if (!vehicle) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }
    if (!isAdmin && vehicle.user_id !== user_id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    Vehicle.delete(vehicle_id, (err, result) => {
      if (err) {
        return res.status(500).json({ message: 'Error deleting vehicle', error: err.message });
      }
      if (result.changes === 0) {
        return res.status(404).json({ message: 'Vehicle not found' });
      }
      res.json({ message: 'Vehicle deleted successfully' });
    });
  });
};
