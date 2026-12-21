import {
    registerCaptain,
    loginCaptain,
    captainProfile,
    logoutCaptain
} from "../controllers/captain.controller.js"
import { Router } from 'express';
import { body } from "express-validator";
import { authcaptain } from "../middleware/auth.middleware.js";
import BlacklistTokenModel from "../models/blacklistToken.models.js";

const router = Router();




//register user 
router.post('/register', [
    body('email').isEmail().withMessage('invalid email'),
    body('fullname.firstname').isLength({ min: 3 }).withMessage('first name must be at least of 3 char'),
    body('password').isLength({ min: 6 }).withMessage('password must be at least of 6 char'),
    body('vehicle.color').isLength({ min: 3 }).withMessage('color must be at least of 3 char'),
    body('vehicle.plate').isLength({ min: 3 }).withMessage('plate must be at least of 3 char'),
    body('vehicle.capacity').isLength({ min: 1 }).withMessage('capacity must be at least of 3 '),
    body('vehicle.vehicleType').isIn(['car','motorcycle','auto']).withMessage('invalid selection')

], registerCaptain);

//login user 
router.post('/login',[
    body('email').isEmail().withMessage('invalid email'),
    body('password').isLength({min:6}).withMessage('password must be of 6 chars ')
],loginCaptain)

//get user profile actually captain
router.get('/profile',authcaptain,captainProfile);

router.post('/logout',authcaptain,logoutCaptain)


export default router;