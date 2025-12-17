import User from '../models/user.js';

export const getAllUsers = (req, res) => {
  User.getAll((err, users) => {
    if (err) {
      return res.status(500).json({ message: 'Database error', error: err.message });
    }
    res.json({ users });
  });
};

export const getUserById = (req, res) => {
  const { user_id } = req.params;

  User.findById(user_id, (err, user) => {
    if (err) {
      return res.status(500).json({ message: 'Database error', error: err.message });
    }
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({ user });
  });
};

export const updateUser = (req, res) => {
  const { user_id } = req.params;
  const { name, email, phone, role } = req.body;

  if (!name || !email || !role) {
    return res.status(400).json({ message: 'Name, email, and role are required' });
  }

  if (!['admin', 'driver'].includes(role)) {
    return res.status(400).json({ message: 'Role must be either admin or driver' });
  }

  User.update(user_id, { name, email, phone, role }, (err, result) => {
    if (err) {
      return res.status(500).json({ message: 'Error updating user', error: err.message });
    }
    if (result.changes === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({ message: 'User updated successfully' });
  });
};

export const deleteUser = (req, res) => {
  const { user_id } = req.params;

  User.delete(user_id, (err, result) => {
    if (err) {
      return res.status(500).json({ message: 'Error deleting user', error: err.message });
    }
    if (result.changes === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({ message: 'User deleted successfully' });
  });
};
