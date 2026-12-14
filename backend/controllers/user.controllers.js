import userModel from "../models/user.models.js";
import createUser from "../service/user.service.js";
import asynchandler from "../utilis/asynchandler.js";
import validationResult from "express-validator";
import Apierror from "../utilis/Apiresponse.js";

const registerUser =asynchandler(async(req,res)=>{
    // const{name,email,password}=req.body();
    const errors =validationResult(req);
    if(!errors.isEmpty()){
        throw new Apierror(400,"validation failed",errors.array());
    }
    const {firstname,lastname,email,password}=req.body;
    //password hashing
    const hashpassword= await userModel.hashpassword(password);//function 2
    const user = await createUser(firstname,lastname,email,hashpassword);
    // res.status(201).json({status:"success",data:user});
    const token =user.generateAuthToken();//function 2
    return res.status(200).json(
    new Apiresponse(200,{user,token},"registration successfull wow😀")
  )


})

export {registerUser}