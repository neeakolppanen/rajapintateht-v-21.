const express = require('express');
const app = express();

app.use(express.json());

app.use((req,res,next)=>{
    console.log('The common middleware called');
    next();
});

app.use('/example', (req,res,next)=>{
    console.log('The example middleware called');
    next();
});

app.get('/', (req,res)=>{
    res.send('Hello World');
});

app.get('/example', (req,res)=>{
    res.send('I am example');
    console.log('I am example');
});

const booksRouter = require('./routes/books');
app.use('/', booksRouter);

app.listen(3000, ()=>console.log('Server running on port 3000'));