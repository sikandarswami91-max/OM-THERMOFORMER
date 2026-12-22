import { Router } from 'express';
import { getMachineBySlug, listMachines } from '../controllers/machineController.js';

export const machineRoutes = Router();

machineRoutes.get('/', listMachines);
machineRoutes.get('/:slug', getMachineBySlug);
