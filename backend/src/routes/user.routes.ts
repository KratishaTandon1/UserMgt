import { Router } from 'express';
import { getUsers, getUserById, createUser, updateUser, deleteUser } from '../controllers/user.controller';
import { authenticate, authorizeRoles } from '../middleware/auth.middleware';
import { Role } from '../models/User';

const router = Router();

router.use(authenticate);

// Protected routes
router.get('/', authorizeRoles(Role.ADMIN, Role.MANAGER), getUsers);
router.get('/:id', getUserById);
router.post('/', authorizeRoles(Role.ADMIN), createUser);
router.put('/:id', updateUser);
router.delete('/:id', authorizeRoles(Role.ADMIN), deleteUser);

export default router;
