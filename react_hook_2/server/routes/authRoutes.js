import{Router} from 'express';
import{requireAuth} from '../middleware/requireAuth.js'
import{
    getTasks,
    createTask,
    updateTask,
    deleteTask
} from '../controllers/authController.js';

const router = Router();

router.use(requireAuth);

router.get('/', getTask);
router.post('/', createTask);
router.patch('/:id', updateTask);
router.delete('/:id', deleteTask);

export default router;
