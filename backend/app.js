//const dotenv=require('dotenv');
//dotenv.config();//ye sbse phle use rte hai to sbse phle start hota hai 
import cookieParser from 'cookie-parser'; // ✅ correct
import cors from 'cors';
import userrouter from './routes/user.routes.js';
import captainrouter from './routes/captain.routes.js'
import express from 'express';
import connecttodb from './db/db.js';
//const express=require('express');
const app=express();
//special thing to load env file in e56 
//const cors=require('cors');
// app.use(cors({
//     origin: process.env.CORS_ORIGIN,
//     credentials: true
// }));


//const connecttodb=require('./db/db');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());



app.get('/',(req,res)=>{
    res.send('hello world');
})

app.use('/users',userrouter);
app.use('/captains',captainrouter)

connecttodb();

export {app}