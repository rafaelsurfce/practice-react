const mongoose =  require('mongoose');

const noteSchema = new mongoose.Schema({                        //INFORMA COMO UM OBJETO DEVE SER ARMAZENADO NO BANCO DE DADOS
                                                                //CRIA O MODELO DE ARMAZENAMENTO NO BD
    content: {                                                  //É POSSÍVEL DEFINIR REGRAS DE VALIDAÇÃO
        type: String,
        minLength: 5,
        required: true,
    },                                            
    important: Boolean,
    user: {
        type: mongoose.Schema.Types.ObjectId,                   //DEFINE QUE O CAMPO ARMAZENARÁ UM OBJETO
        ref: 'User'                                             //REFERENCE QUE O OBJETO É DO TIPO NOTE
    }
});

noteSchema.set('toJSON',{                                       //MODIFICA O ATRIBUTO 'ID' QUE ESTÁ EM OBJETO PARA STRING E  
    transform: (document, returnedObject) =>{                   //EXCLUI A RETORNADA O RETORNO DO CAMPO DE VISIONAMENTO '__V'
        returnedObject.id = returnedObject._id.toString()
        delete returnedObject._id
        delete returnedObject.__v
    }
})

module.exports = mongoose.model('Note', noteSchema);