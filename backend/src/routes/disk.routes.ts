import { Router } from 'express';
import { createDisk, getAllDisks, getDiskById, updateDisk, deleteDisk} from '../controllers/disk.controller.js';

const router = Router();

// /api/disks
router.post('/', createDisk);
router.get('/', getAllDisks);
router.get('/:id', getDiskById);
router.put('/:id', updateDisk);
router.delete('/:id', deleteDisk);

export default router;