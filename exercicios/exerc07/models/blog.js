const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
    title: String,
    author: String,
    url: String,
    likes: Number,
    user: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        }
    ]
});

blogSchema.set('toJSON', {                                       //MODIFICA O ATRIBUTO 'ID' QUE ESTÁ EM OBJETO PARA STRING E  
    transform: (document, returnedObject) => {                   // EXCLUI A RETORNADA O RETORNO DO CAMPO DE VISIONAMENTO '__V'
        returnedObject.id = returnedObject._id.toString()
        delete returnedObject._id
        delete returnedObject.__v
    }
});

module.exports = mongoose.model('Blog', blogSchema);