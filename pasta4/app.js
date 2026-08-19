const config = require('./utils/config');
const logger = require('./utils/logger');
const express = require('express');
const app = express();                                                  //inicia a aplicação EXPRESS  
const cors = require('cors');
const notesRouter = require('./controllers/notes');
const usersRouter = require('./controllers/users');
const loginRouter = require('./controllers/login');
const requestLoggen = require('./middlewares/loggen');
const errorHandler = require('./middlewares/error');
const mongoose = require('mongoose');

app.use(cors());                                                        //permite receber e fazer requisições de outro domínio 
app.use(express.static('build'));                                       //executa a pasta build criada para o FRONT
app.use(express.json());                                                //permite receber requisições/fomurlários JSON
app.use(express.urlencoded({ extended: true })); 
app.use(requestLoggen);
app.use(errorHandler);



mongoose.set('strictQuery', false);
logger.infor('Conectando ao mongoDB...');

mongoose.connect(config.MONGODB_URL).then(result =>{                           //ESTABELECE A CONEXÃO COM O BANCO DE DADOS;
    logger.infor('Connected  to Mongo');
}).catch(error =>{
    logger.error('error connecting to mongoDB: ', error.message);
});

app.use('/api/notes', notesRouter);
app.use('/api/users', usersRouter);
app.use('/api/login', loginRouter);

module.exports = app;