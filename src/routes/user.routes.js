import {Router} from 'express';
import { registeruser } from '../controllers/user.contoller.js';

const router=Router()

router.route("/register").post(registeruser);



export default router