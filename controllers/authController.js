import User from '../models/user.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const register = (req, res) => {
  const { name, email, phone, role, password } = req.body;

  if (!name || !email || !role || !password) {
    return res.status(400).json({ message: 'Name, email, role, and password are required' });
  }

  if (!['admin', 'driver'].includes(role)) {
    return res.status(400).json({ message: 'Role must be either admin or driver' });
  }

  User.findByEmail(email, (err, existingUser) => {
    if (err) {
      return res.status(500).json({ message: 'Database error', error: err.message });
    }
    if (existingUser) {
      return res.status(409).json({ message: 'Email already exists' });
    }

    User.create({ name, email, phone, role, password }, (err, user) => {
      if (err) {
        return res.status(500).json({ message: 'Error creating user', error: err.message });
      }
      res.status(201).json({ message: 'User registered successfully', user });
    });
  });
};

export const login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  User.findByEmail(email, (err, user) => {
    if (err) {
      return res.status(500).json({ message: 'Database error', error: err.message });
    }
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isPasswordValid = bcrypt.compareSync(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign(
      { user_id: user.user_id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({ message: 'Login successful', token, user: { user_id: user.user_id, name: user.name, email: user.email, role: user.role } });
  });
};
