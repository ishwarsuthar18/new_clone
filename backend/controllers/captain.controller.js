import captainModel from "../models/captain.models.js";
import { createCaptain } from "../service/captain.service.js";
import { asyncHandler } from "../utilis/asynchandler.js";
import { Apiresponse } from "../utilis/Apiresponse.js";
import { Apierror } from "../utilis/Apierror.js";
import { validationResult } from "express-validator";
import BlacklistTokenModel from "../models/blacklistToken.models.js";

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
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        throw new Apierror(400, "hello i am under the water ");
    }
    const { email, password } = req.body;
    const captain = await captainModel.findOne({ email }).select('+password');
    if (!captain) {
        // return
        throw new Apierror(401, 'invalid e-mail or password ');
    }
    const ismatch = await captain.comparePassword(password);
    if (!ismatch) {
        throw new Apierror(401, 'invalid e-mail or password');
    }
    const token = captain.generateAuthToken();
    //const token = user.generateAuthToken();
   // res.cookie("hello ishwar");
  res.cookie("captaintoken", token);
//console.log("1. Token type:", typeof token);
//console.log("2. Set-Cookie header:", res.getHeader("Set-Cookie"));

return res.status(200).json(
    new Apiresponse(200, { token, captain }, "login successful")
);

})


const captainProfile = asyncHandler(async (req, res, next) => {
     return res.status(200).json(
       new Apiresponse(200, { captain: req.captain}, "captain profile fetched successfully")
  );

})

const logoutCaptain = asyncHandler(async (req, res, next) => {
    const token = req.cookies.captaintoken || req.headers.authorization?.split(" ")[1];

    // Add the token to the blacklist
    await BlacklistTokenModel.create({ token });

    // Clear the cookie from client
    res.clearCookie("captaintoken");

    return res.status(200).json(
        new Apiresponse(200, null, "captain logged out successfully")
    );
});

export { registerCaptain, loginCaptain, captainProfile ,logoutCaptain }