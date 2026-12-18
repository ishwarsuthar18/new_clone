import userModel from "../models/user.models.js";
import { createUser } from "../service/user.service.js";
import { asyncHandler } from "../utilis/asynchandler.js";
import { validationResult } from "express-validator";
import { Apierror } from "../utilis/Apierror.js"
import { Apiresponse } from "../utilis/Apiresponse.js";
import BlacklistTokenModel from "../models/blacklistToken.models.js";

const registerUser = asyncHandler(async (req, res) => {
  // const{name,email,password}=req.body();
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new Apierror(400, "validation failed", errors.array());
  }
  const { fullname: { firstname, lastname }, email, password } = req.body;
  //password hashing
  const hashpassword = await userModel.hashPassword(password);//function 2
  const isUserAlreadyExist = await userModel.findOne({ email });
  if (isUserAlreadyExist) {
    throw new Apierror(409, "User already exists");
  }
  const user = await createUser(firstname, lastname, email, hashpassword);
  // res.status(201).json({status:"success",data:user});
  const token = user.generateAuthToken();//function 2
  return res.status(200).json(
    new Apiresponse(200, { token, user }, "registration successfull wow😀")
  )


})



const loginUser= asyncHandler(async(req,res,next)=>{
    //  const (!errors.isempty())
    const errors=validationResult(req);
    if(!errors.isEmpty()){
       throw new Apierror(400, "validation failed", errors.array());
    }

    const {email,password}=req.body;
    const user =await userModel.findOne({email}).select("+password");
    if(!user){
        throw new Apierror(401, "no user with this email found");
    }
    const isMatch = await user.comparePassword(password);
    if(!isMatch){
        throw new Apierror(401, "please enter correct password");
    }
    //sari chiz shi hogi to token generate
    const token = user.generateAuthToken();
    res.cookie("token", token, /*{
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        maxAge: 24 * 60 * 60 * 1000 // 1 day
    }*/);

    return res.status(200).json(
        new Apiresponse(200, { token, user }, "login successful")
    );

})


const getUserprofile=asyncHandler(async(req,res,next)=>{
  return res.status(200).json(
    new Apiresponse(200, { user: req.user }, "user profile fetched successfully")
  );
})


const logoutUser = asyncHandler(async (req, res, next) => {
 
  res.clearCookie("token");
  const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

  // Add the token to the blacklist
  await BlacklistTokenModel.create({ token: token });

  return res.status(200).json(
    new Apiresponse(200, null, "logged out successful")
  );
})


export { registerUser, loginUser, getUserprofile ,logoutUser }