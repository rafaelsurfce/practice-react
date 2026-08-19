const userRouter = require('express').Router();
const User = require('../models/user');
const logger = require('../utils/logger');
const bcrypt = require('bcrypt');

userRouter.get('/', async (request, response)=>{
    try{
        const users = await User.find({}).populate('blogs', {title: 1, author: 1, url: 1, likes: 1 });
        response.json(users);

    }catch(error){
        logger.error(error);
    }
    
})

userRouter.post('/', async (request, response)=>{
    const content = request.body;
   

    if(!content || (content.username.length < 3 || content.password.length < 3)) return response.status(400).json({
        error: 'content missing'
    });

    if(await User.findOne({username: content.username})) return response.status(409).json({                             //EXERC4.16*
        error: 'Username em uso'
    });

    const passwordHash = await bcrypt.hash(content.password, 15); 

    const user = new User({
        username: content.username,
        name: content.name,
        passwordHash,
    })

    try{
        const userSaved = await user.save();
        response.status(201).json(userSaved);
    }catch(error){
        logger.error(error);
    }
})





module.exports = userRouter;