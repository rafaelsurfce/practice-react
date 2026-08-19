const notesRouter = require('express').Router();                              //USADO PARA EXECUTAR ROTAS E MIDDLEWARE
const jwt = require('jsonwebtoken');
const Note = require('../models/note');
const User = require('../models/user');
const autenticar = require('../middlewares/authentication');


notesRouter.get('/', autenticar, async (request, response, next) => {                          //ROTA PARA RESPONDER REQUISIÇÕES DAS NOTAS
    const result = await Note.find({}).populate('user', {username: 1, name: 1});
    response.json(result)
    /*
    Note.find({}).then(result => {
        response.json(result);
    }).catch(error => next(error));
    */
});


notesRouter.get('/:id', async (request, response, next) => {                       //

    try {
        const result = await Note.findById(request.params.id);
        if (result) response.json(result);
        else response.status(404).end();

    } catch (error) {
        next(error);
    }

    // Note.findById(request.params.id).then(note => {
    //     if (note) {
    //         response.json(note);
    //     } else {
    //         response.status(404).end()
    //     }

    // }).catch(error => {
    //     //console.log(error);
    //     //response.status(400).send({ error: 'malformatted id'});

    //     next(error);
    // });

});

notesRouter.delete('/:id', autenticar, async (request, response, next) => {


    try {
        await Note.findByIdAndDelete(request.params.id);
        response.status(204).end();
    } catch (error) {
        next(error);
    }




    // Note.findByIdAndDelete(request.params.id).then(result => {          //"acharPorIdERemover"
    //   response.status(204).end() 
    // }).catch(error => next(error));
});

notesRouter.put('/:id', autenticar, async (request, response, next) => {
    const { content, important } = request.body;

    try {
        const updateNote = await Note.findByIdAndUpdate(request.params.id, { content, important },
            { new: true, runValidators: true, context: 'query' });

        response.json(updateNote);
    }
    catch (error) {
        next(error);
    }

    // Note.findByIdAndUpdate(request.params.id, {content, important}, {new: true, runValidators: true, context: 'query'}).then(updateNote =>{
    //    
    //     response.json(updateNote);
    // }).catch(error =>{next(error)});


});


notesRouter.post('/', autenticar, async (request, response, next) => {
    const body = request.body;                                           // RESQUEST acessa o body para recuperar os dados enviados via POST



    if (!body.content) {
        return response.status(400).json({
            error: 'content missing'
        })
    }

    const user = await User.findById(request.user.id);


    const note = new Note({
        content: body.content,
        important: body.important || false,
        user: user.id


    })

    try {
        const savedNote = await note.save();
        user.notes = user.notes.concat(savedNote._id);
        await user.save();
        response.status(201).json(savedNote);

    } catch (error) {
        next(error);
    }


    // note.save().then(savedNote => {
    //     response.json(savedNote);
    // }).catch( error => next(error));
})



module.exports = notesRouter;