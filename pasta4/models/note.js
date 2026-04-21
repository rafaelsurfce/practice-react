const mongoose = require('mongoose');

mongoose.set('strictQuery', false);

const url = process.env.MONGODB_URL;

console.log('connecting to', url);

mongoose.connect(url).then(result =>{                           //ESTABELECE A CONEXÃO COM O BANCO DE DADOS;
    console.log('Connected  to Mongo')
}).catch(error =>{
    console.log('error connecting to mongoDB: ', error.message)
});

const noteSchema = new mongoose.Schema({                        //INFORMA COMO UM OBJETO DEVE SER ARMAZENADO NO BANCO DE DADOS
    content: String,                                            //CRIA O MODELO DE ARMAZENAMENTO NO BD
    important: Boolean,
});

noteSchema.set('toJSON',{                                       //MODIFICA O ATRIBUTO 'ID' QUE ESTÁ EM OBJETO PARA STRING E  
    transform: (document, returnedObject) =>{                   // EXCLUI A RETORNADA O RETORNO DO CAMPO DE VISIONAMENTO '__V'
        returnedObject.id = returnedObject._id.toString()
        delete returnedObject._id
        delete returnedObject._v
    }
})

module.exports = mongoose.model('Note', noteSchema);