import db from '../config/database.js';
import { calculateFee } from '../utils/feeCalculator.js';

class ParkingRecord {
  static create(parkingData, callback) {
    const { vehicle_id, entry_time } = parkingData;
    const sql = `INSERT INTO parking_records (vehicle_id, entry_time) VALUES (?, ?)`;
    db.run(sql, [vehicle_id, entry_time], function(err) {
      if (err) {
        return callback(err);
      }
      callback(null, { parking_id: this.lastID, vehicle_id, entry_time });
    });
  }

  static findById(parking_id, callback) {
    const sql = `SELECT pr.*, v.plate_number, u.name as owner_name FROM parking_records pr JOIN vehicles v ON pr.vehicle_id = v.vehicle_id JOIN users u ON v.user_id = u.user_id WHERE pr.parking_id = ?`;
    db.get(sql, [parking_id], (err, row) => {
      if (err) {
        return callback(err);
      }
      callback(null, row);
    });
  }

  static getAll(callback) {
    const sql = `SELECT pr.*, v.plate_number, u.name as owner_name FROM parking_records pr JOIN vehicles v ON pr.vehicle_id = v.vehicle_id JOIN users u ON v.user_id = u.user_id ORDER BY pr.entry_time DESC`;
    db.all(sql, [], (err, rows) => {
      if (err) {
        return callback(err);
      }
      callback(null, rows);
    });
  }

  static getByUserId(user_id, callback) {
    const sql = `SELECT pr.*, v.plate_number FROM parking_records pr JOIN vehicles v ON pr.vehicle_id = v.vehicle_id WHERE v.user_id = ? ORDER BY pr.entry_time DESC`;
    db.all(sql, [user_id], (err, rows) => {
      if (err) {
        return callback(err);
      }
      callback(null, rows);
    });
  }

  static updateExit(parking_id, exit_time, callback) {
    // First, get the entry_time
    const sql1 = `SELECT entry_time FROM parking_records WHERE parking_id = ? AND status = 'parked'`;
    db.get(sql1, [parking_id], (err, row) => {
      if (err) {
        return callback(err);
      }
      if (!row) {
        return callback(null, { changes: 0 });
      }
      const { totalHours, fee } = calculateFee(row.entry_time, exit_time);
      const sql2 = `UPDATE parking_records SET exit_time = ?, total_hours = ?, amount_paid = ?, status = 'exited' WHERE parking_id = ? AND status = 'parked'`;
      db.run(sql2, [exit_time, totalHours, fee, parking_id], function(err) {
        if (err) {
          return callback(err);
        }
        callback(null, { changes: this.changes });
      });
    });
  }

  static getParkedVehicles(callback) {
    const sql = `SELECT pr.*, v.plate_number, u.name as owner_name FROM parking_records pr JOIN vehicles v ON pr.vehicle_id = v.vehicle_id JOIN users u ON v.user_id = u.user_id WHERE pr.status = 'parked' ORDER BY pr.entry_time DESC`;
    db.all(sql, [], (err, rows) => {
      if (err) {
        return callback(err);
      }
      callback(null, rows);
    });
  }

  static getDailyReport(date, callback) {
    const sql = `SELECT COUNT(*) as total_vehicles, SUM(fee) as total_revenue FROM parking_records WHERE strftime('%Y-%m-%d', end_time) = ? AND end_time IS NOT NULL`;
    db.get(sql, [date], (err, row) => {
      if (err) {
        return callback(err);
      }
      callback(null, row);
    });
  }

  static getMonthlyReport(year, month, callback) {
    const sql = `SELECT COUNT(*) as total_vehicles, SUM(fee) as total_revenue, AVG(fee) as average_revenue FROM parking_records WHERE strftime('%Y', end_time) = ? AND strftime('%m', end_time) = ? AND end_time IS NOT NULL`;
    db.get(sql, [year.toString(), month.toString().padStart(2, '0')], (err, row) => {
      if (err) {
        return callback(err);
      }
      callback(null, row);
    });
  }
}

export default ParkingRecord;
