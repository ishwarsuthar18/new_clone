import userModel from "../models/user.models.js";
import { createUser } from "../service/user.service.js";
import { asyncHandler } from "../utilis/asynchandler.js";
import { validationResult } from "express-validator";
import { Apierror } from "../utilis/Apierror.js"
import { Apiresponse } from "../utilis/Apiresponse.js";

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

export { registerUser }