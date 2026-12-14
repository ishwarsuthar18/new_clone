import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


const userSchema = new mongoose.Schema(
  {
    fullname:{
        firstname:{
            type:string,
            required:true,
            minlength:[2,"firstname should be at least 2 char"]
        },
        lastname:{
            type:string,
            required:true,
            minlength:[2,"lastname should be at least 2 char"]
        }
    },
      email:{
        required:true,
        type:string,
        unique:true,
        minlength:[5,"email should be at least 5 char"]
      },
      password:{
type:string,
required:true,
minlength:[6,"password should be at least 6 char"],
select:false, //user ke sath nhi jayega

      },
      socketId:{
        type:string,
      }
      
}

);

userSchema.method.generateAuthToken = function(){
  const token = jwt.sign({_id:this._id},process.env.JWT_SECRET_KEY,{expiresIn:"1d"});
  return token;
}
userSchema.method.comparePassword = async function(password){
 // const isMatch = 
  return await bcrypt.compare(password,this.password);
  
}
//password ko hash krne wala function
userSchema.static.hashPassword = async function(password){
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password,salt);
}
const userModel=mongoose.model('User',userSchema);
// export default 
export default userModel;
 