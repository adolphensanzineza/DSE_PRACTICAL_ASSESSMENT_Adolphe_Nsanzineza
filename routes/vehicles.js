import express from 'express';
const router = express.Router();
import { createVehicle, getAllVehicles, getVehicleById, updateVehicle, deleteVehicle } from '../controllers/vehicleController.js';
import { authenticateToken } from '../middleware/auth.js';

router.post('/', authenticateToken, createVehicle);
router.get('/', authenticateToken, getAllVehicles);
router.get('/:vehicle_id', authenticateToken, getVehicleById);
router.put('/:vehicle_id', authenticateToken, updateVehicle);
router.delete('/:vehicle_id', authenticateToken, deleteVehicle);

export default router;
