const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const blogRouter = require('./controllers/blog');
const userRouter = require('./controllers/users');
const loginRouter = require('./controllers/login');
const config = require('./utils/config');
const logger = require('./utils/logger');
const app = express();

app.use(cors());
app.use(express.json());


mongoose.set('strictQuery', false);
logger.infor("Conectando ao MongoDB...");

mongoose.connect(config.urlMongo).then(result =>{
    logger.infor("Connected MongoDB");
}).catch(error =>{
    logger.error("error connecting to mongoDB: ", error.message);
})



app.use('/login', loginRouter);
app.use('/api/blogs', blogRouter);
app.use('/api/users', userRouter);      //EXERC 4.15
module.exports = app;