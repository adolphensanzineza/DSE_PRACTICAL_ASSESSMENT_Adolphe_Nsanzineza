import db from '../config/database.js';

class Vehicle {
  static create(vehicleData, callback) {
    const { user_id, plate_number, vehicle_type } = vehicleData;
    const sql = `INSERT INTO vehicles (user_id, plate_number, vehicle_type) VALUES (?, ?, ?)`;
    db.run(sql, [user_id, plate_number, vehicle_type], function(err) {
      if (err) {
        return callback(err);
      }
      callback(null, { vehicle_id: this.lastID, user_id, plate_number, vehicle_type });
    });
  }

  static findById(vehicle_id, callback) {
    const sql = `SELECT v.*, u.name as owner_name FROM vehicles v JOIN users u ON v.user_id = u.user_id WHERE v.vehicle_id = ?`;
    db.get(sql, [vehicle_id], (err, row) => {
      if (err) {
        return callback(err);
      }
      callback(null, row);
    });
  }

  static findByUserId(user_id, callback) {
    const sql = `SELECT * FROM vehicles WHERE user_id = ?`;
    db.all(sql, [user_id], (err, rows) => {
      if (err) {
        return callback(err);
      }
      callback(null, rows);
    });
  }

  static getAll(callback) {
    const sql = `SELECT v.*, u.name as owner_name FROM vehicles v JOIN users u ON v.user_id = u.user_id`;
    db.all(sql, [], (err, rows) => {
      if (err) {
        return callback(err);
      }
      callback(null, rows);
    });
  }

  static update(vehicle_id, vehicleData, callback) {
    const { plate_number, vehicle_type } = vehicleData;
    const sql = `UPDATE vehicles SET plate_number = ?, vehicle_type = ? WHERE vehicle_id = ?`;
    db.run(sql, [plate_number, vehicle_type, vehicle_id], function(err) {
      if (err) {
        return callback(err);
      }
      callback(null, { changes: this.changes });
    });
  }

  static delete(vehicle_id, callback) {
    const sql = `DELETE FROM vehicles WHERE vehicle_id = ?`;
    db.run(sql, [vehicle_id], function(err) {
      if (err) {
        return callback(err);
      }
      callback(null, { changes: this.changes });
    });
  }
}

export default Vehicle;
