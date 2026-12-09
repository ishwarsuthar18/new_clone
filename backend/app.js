const dotenv=require('dotenv');
dotenv.config();//ye sbse phle use rte hai to sbse phle start hota hai 



const express=require('express');
const app=express();
const connecttodb=require('./db.js/db');
const cors=require('cors');
app.use(cors());


app.get('/',(req,res)=>{
    res.send('hello world');
})

connecttodb();

module.exports=app;