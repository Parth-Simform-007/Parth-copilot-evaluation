import { Router } from 'express';
import healthRoutes from './health.routes';
import taskRoutes from './task.routes';

const router = Router();

// Health check route
router.use('/health', healthRoutes);

// API routes
router.use('/api/tasks', taskRoutes);

export default router;
