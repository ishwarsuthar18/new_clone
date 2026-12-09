import mongoose from "mongoose";
 

function connecttodb(){
    mongoose.connect(process.env.MONGO_URI,{usenewUrlParser:true,useUnifiedTopology:true}).then(()=>{
   console.log('connected to db');
    }).catch(err=>console.log(err));
}

module.exports=connecttodb;