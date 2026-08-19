const bcrypt = require('bcrypt');
const usersRouter = require('express').Router();
const User = require("../models/user");

usersRouter.get('/', async (request, response, next) => {
    try {
        const users = await User.find({}).populate('notes', {content: 1, important: 1});                             //apos ser feita a primeira consulta
        response.json(users);                                                                                       //o populate define que o ID cadastrado
    }catch(error){                                                                                                  //em referências de notas é substituido
        next(error);                                                                                                // pelas próprias notas
    }

})

usersRouter.post('/', async (request, response) => {
    const { username, name, password } = request.body;




    const passwordHash = await bcrypt.hash(password, 10);                       //GERA UM HASH DA SENHA PARA SER ARMAZENADO

    const user = new User({
        username,
        name,
        passwordHash,
    })
    const savedUser = await user.save()
    response.status(201).json(savedUser);
})



module.exports = usersRouter;