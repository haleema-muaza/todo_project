import express from 'express';
import connectdb from './config/db.js';
import dotenv from 'dotenv';

const app = express();

dotenv.config();

const port = process.env.PORT;

connectdb();

app.get('/', (req, res) => {
    console.log(req)
    res.send('Hello World!')
})

app.listen(port, () => (console.log("Server started")));
