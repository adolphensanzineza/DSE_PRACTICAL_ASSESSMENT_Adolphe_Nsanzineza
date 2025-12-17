import express from 'express';
const router = express.Router();
import { recordEntry, recordExit, getParkingHistory, getParkedVehicles, getDailyReport, getMonthlyReport } from '../controllers/parkingController.js';
import { authenticateToken, authorizeAdmin } from '../middleware/auth.js';

router.post('/entry', authenticateToken, authorizeAdmin, recordEntry);
router.post('/exit', authenticateToken, authorizeAdmin, recordExit);
router.get('/history', authenticateToken, getParkingHistory);
router.get('/parked', authenticateToken, authorizeAdmin, getParkedVehicles);
router.get('/reports/daily', authenticateToken, authorizeAdmin, getDailyReport);
router.get('/reports/monthly', authenticateToken, authorizeAdmin, getMonthlyReport);

export default router;
