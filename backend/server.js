import express from 'express';
import connectdb from './config/db.js';
import dotenv from 'dotenv';
import Todos from './models/todomodels.js';

dotenv.config();

const app = express(); 

const port = process.env.PORT;
 
console.log(port)

connectdb();

app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));

app.get('/', async(req, res) => {
    let todos = await Todos.find();

    res.send(todos);
})

app.post('/create', async(req, res) => {
    console.log(req.body);
    let {title, description} = req.body;

    let todo = await Todos.create({
        title,
        description
    })

    res.send(todo)
})

app.listen(port, () => (console.log("Server started")));
