# DSE Practical Assessment - Adolphe Nsanzineza

A Node.js Express API for managing parking records, users, vehicles, and generating reports.

## Features

- User authentication and authorization (Admin and Driver roles)
- Vehicle management
- Parking entry/exit recording
- Parking history and reports
- Fee calculation based on parking duration

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file with the following variables:
   ```
   JWT_SECRET=your_jwt_secret_here
   PORT=3000
   ```
4. Run the application:
   ```bash
   npm start
   ```
   Or for development:
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Users (Admin only)
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Vehicles
- `POST /api/vehicles` - Add a vehicle
- `GET /api/vehicles` - Get user's vehicles
- `PUT /api/vehicles/:id` - Update vehicle
- `DELETE /api/vehicles/:id` - Delete vehicle

### Parking
- `POST /api/parking/entry` - Record vehicle entry (Admin only)
- `POST /api/parking/exit` - Record vehicle exit (Admin only)
- `GET /api/parking/history` - Get parking history
- `GET /api/parking/parked` - Get currently parked vehicles (Admin only)
- `GET /api/parking/reports/daily?date=YYYY-MM-DD` - Get daily report (Admin only)
- `GET /api/parking/reports/monthly?year=YYYY&month=MM` - Get monthly report (Admin only)

## Database Schema

The application uses SQLite with the following tables:
- `users` - User information
- `vehicles` - Vehicle details
- `parking_records` - Parking entries and exits

## Fee Calculation

- First hour: 1500 RWF
- Additional hours: 1000 RWF per hour

## Technologies Used

- Node.js
- Express.js
- SQLite
- JWT for authentication
- bcrypt for password hashing

## License

ISC
