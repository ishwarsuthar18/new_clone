import {Router} from "express";
import {body} from "express-validator";
import {registerUser} from "../controllers/user.controllers.js";
import {loginUser} from "../controllers/user.controllers.js";
import {getUserprofile} from "../controllers/user.controllers.js";
import {authmiddleware} from "../middleware/auth.middleware.js";
import {logoutUser} from "../controllers/user.controllers.js";

const router =Router();

router.post("/register",[
    body("fullname.firstname").isLength({min:3}).withMessage("first name should be at least of 3 characters"),
    // body("fullname.lastname").isLength({min:3}).withMessage("last name should be at least of 3 characters"),
    body("email").isEmail().withMessage("invalid email"),
    body("password").isLength({ min: 6 }).withMessage("password should be at least of 6 characters")
],  registerUser);    


router.post("/login",[
    body("email").isEmail().withMessage("invalid email"),
    body("password").isLength({ min: 6 }).withMessage("password should be at least of 6 characters")
],  loginUser);

router.get("/userprofile",authmiddleware,getUserprofile);
router.get("/logout",authmiddleware,logoutUser);

export default router;

