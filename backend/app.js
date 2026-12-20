import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import userrouter from './routes/user.routes.js';
import captainrouter from './routes/captain.routes.js';
import connecttodb from './db/db.js';

const app = express();

app.use(cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get('/', (req, res) => {
    res.send('hello world');
});

app.use('/users', userrouter);
app.use('/captain', captainrouter);

connecttodb();

export { app };