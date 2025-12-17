import db from '../config/database.js';
import bcrypt from 'bcryptjs';

class User {
  static create(userData, callback) {
    const { name, email, phone, role, password } = userData;
    const hashedPassword = bcrypt.hashSync(password, 10);

    const sql = `INSERT INTO users (name, email, phone, role, password) VALUES (?, ?, ?, ?, ?)`;
    db.run(sql, [name, email, phone, role, hashedPassword], function(err) {
      if (err) {
        return callback(err);
      }
      callback(null, { user_id: this.lastID, name, email, phone, role });
    });
  }

  static findByEmail(email, callback) {
    const sql = `SELECT * FROM users WHERE email = ?`;
    db.get(sql, [email], (err, row) => {
      if (err) {
        return callback(err);
      }
      callback(null, row);
    });
  }

  static findById(user_id, callback) {
    const sql = `SELECT user_id, name, email, phone, role, created_at FROM users WHERE user_id = ?`;
    db.get(sql, [user_id], (err, row) => {
      if (err) {
        return callback(err);
      }
      callback(null, row);
    });
  }

  static getAll(callback) {
    const sql = `SELECT user_id, name, email, phone, role, created_at FROM users`;
    db.all(sql, [], (err, rows) => {
      if (err) {
        return callback(err);
      }
      callback(null, rows);
    });
  }

  static update(user_id, userData, callback) {
    const { name, email, phone, role } = userData;
    const sql = `UPDATE users SET name = ?, email = ?, phone = ?, role = ? WHERE user_id = ?`;
    db.run(sql, [name, email, phone, role, user_id], function(err) {
      if (err) {
        return callback(err);
      }
      callback(null, { changes: this.changes });
    });
  }

  static delete(user_id, callback) {
    const sql = `DELETE FROM users WHERE user_id = ?`;
    db.run(sql, [user_id], function(err) {
      if (err) {
        return callback(err);
      }
      callback(null, { changes: this.changes });
    });
  }
}

export default User;
