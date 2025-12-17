import express from 'express';
const router = express.Router();
import { getAllUsers, getUserById, updateUser, deleteUser } from '../controllers/userController.js';
import { authenticateToken, authorizeAdmin } from '../middleware/auth.js';

router.get('/', authenticateToken, authorizeAdmin, getAllUsers);
router.get('/:user_id', authenticateToken, getUserById);
router.put('/:user_id', authenticateToken, authorizeAdmin, updateUser);
router.delete('/:user_id', authenticateToken, authorizeAdmin, deleteUser);

export default router;
