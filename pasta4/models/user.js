const mongoose = require('mongoose');
const uniqueValidator = require('mongoose-unique-validator').default;

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    name: String,
    passwordHash: String,
    notes: [                                                                            // OS IDs das notas são armazenados na matriz de IDS mongo
        {
            type: mongoose.Schema.Types.ObjectId,                                       // DEFINE QUE O CAMPO ARMAZENARÁ UM OBJETO
            ref: 'Note'                                                                 // REFERENCE QUE O OBJETO É DO TIPO NOTE
        }
    ],
})

userSchema.plugin(uniqueValidator);

userSchema.set('toJSON',{
    transform: (document, returnedObject) =>{
        returnedObject.id = returnedObject._id.toString()
        delete returnedObject._id
        delete returnedObject.__v
        delete returnedObject.passwordHash
    }
})

const User = mongoose.model('User', userSchema);

module.exports = User;