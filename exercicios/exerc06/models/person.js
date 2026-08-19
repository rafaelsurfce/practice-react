const mongoose = require('mongoose');

mongoose.set('strictQuery', false);

const url = process.env.MONGODB_URL;


mongoose.connect(url).then(result => {
    console.log('Conectado ao BD MongoDB');
}).catch(error => {
    console.log('Erro de conexão ao MongoDB', error.message);
});

const personSchema = new mongoose.Schema({
    name: {
        type: String,
        minLength: 3,
        required: true
    },
    phone: String,
})

personSchema.set('toJSON', {                                       //MODIFICA O ATRIBUTO 'ID' QUE ESTÁ EM OBJETO PARA STRING E  
    transform: (document, returnedObject) => {                   // EXCLUI A RETORNADA O RETORNO DO CAMPO DE VISIONAMENTO '__V'
        returnedObject.id = returnedObject._id.toString()
        delete returnedObject._id
        delete returnedObject.__v
    }
});

module.exports = mongoose.model('Person', personSchema);