const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const loginRouter = require('express').Router();
const User = require('../models/user');

loginRouter.post('/', async (request, response) => {
    const { username, password } = request.body;                                                               

    const user = await User.findOne({ username });                                                              //consulta o usuário no banco de dados
    const passwordCorrect = user === null ? false : await bcrypt.compare(password, user.passwordHash);          //por meio de seu username unico verif
                                                                                                                //ica se a consulta retorna positivo
                                                                                                                // se sim veirfica a senha passaco com
                                                                                                                // a armazenada 
    if (!(user && passwordCorrect)) {   
        return response.status(401).json({
            error: 'invalid username or password'
        });
    }
    const userForToken = {
        username: user.username,
        id: user._id
    }
    const token = jwt.sign(userForToken, process.env.SECRET, {expiresIn: 60*5});

    response.status(200).json({token, username: user.username, name:user.name});
})



module.exports = loginRouter;