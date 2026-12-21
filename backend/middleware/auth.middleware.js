import userModel from "../models/user.models.js";
import captainModel from "../models/captain.models.js";
//import bycrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { Apierror } from "../utilis/Apierror.js";
import { asyncHandler } from "../utilis/asynchandler.js";
import BlacklistTokenModel from "../models/blacklistToken.models.js";

const authuser = asyncHandler(async (req, res, next) => {
    const token = req.cookies?.token || req.headers.authorization?.split(" ")[1];
    console.log("Cookie received:", Boolean(req.cookies?.token));
    console.log("Cookie header:", Boolean(req.headers.cookie));
    if (!token) {
        return next(new Apierror(401, "You are not logged in"));
    }
    const isBlacklisted = await BlacklistTokenModel.findOne({token: token });
    if (isBlacklisted) {
        return next(new Apierror(401, "unauthorised action ,please try again "));
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
        const user = await userModel.findById(decoded._id);
        req.user = user;
        return next();
    } catch (error) {
        throw new Apierror(401, "Invalid token");
    }

})
const authcaptain = asyncHandler(async (req, res, next) => {
    const token = req.cookies.captaintoken || req.headers.authorization?.split(" ")[1];
    console.log(token)
    if (!token) {
        return next(new Apierror(401, "You are not logged in"));
    }
    const isBlacklisted = await BlacklistTokenModel.findOne({token: token });
    if (isBlacklisted) {
        return next(new Apierror(401, "unauthorised action ,please try again "));
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
        const captain = await captainModel.findById(decoded._id);
        req.captain = captain;
        return next();
    } catch (error) {
        throw new Apierror(401, "Invalid token");
    }

})

export {authuser,authcaptain};


