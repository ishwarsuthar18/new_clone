import captainModel from "../models/captain.models.js";
import { createCaptain } from "../service/captain.service.js";
import { asyncHandler } from "../utilis/asynchandler.js";
import { Apiresponse } from "../utilis/Apiresponse.js";
import { Apierror } from "../utilis/Apierror.js";
import { validationResult } from "express-validator";

const registerCaptain = asyncHandler(async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        throw new Apierror(400, "validation failed", errors.array());
    }
    const { fullname, email, password, vehicle } = req.body;
    const iscaptainalreadyexists = await captainModel.findOne({ email });
    if (iscaptainalreadyexists) {
        throw new Apierror(400, 'captain with this email already exist');
    }
    const hashPassword = await captainModel.hashPassword(password);
    const captain = await createCaptain({
        firstname: fullname.firstname,
        lastname: fullname.lastname,
        email,
        password: hashPassword,
        color: vehicle.color,
        plate: vehicle.plate,
        capacity: vehicle.capacity,
        vehicleType: vehicle.vehicleType

    })
    const token = captain.generateAuthToken();
    return res.status(200).json(
        new Apiresponse(200, { token, captain }, " captain registration successfull wow😀")
    )

})


const loginCaptain = asyncHandler(async (req, res, next) => {
    

})
const captainProfile = asyncHandler(async (req, res, next) => {
    
})

export {registerCaptain,loginCaptain,captainProfile}