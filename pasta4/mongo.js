const mongoose = require('mongoose');

if(process.env.length<3){
    console.log('give passaword as argument');
    process.exit(1);
}

const password = process.argv[2];

const url = `mongodb+srv://fullstack:${password}@cluster0.zrrjacj.mongodb.net/noteApp?appName=Cluster0`;

mongoose.set('strictQuery', false);
mongoose.connect(url);                                          //ESTABELECE A CONEXÃO COM O BANCO DE DADOS;


const noteSchema = new mongoose.Schema({                        //INFORMA COMO UM OBJETO DEVE SER ARMAZENADO NO BANCO DE DADOS
    content: String,                                            //CRIA O MODELO DE ARMAZENAMENTO NO BD
    important: Boolean,
})

const Note = mongoose.model('Note', noteSchema);

/*
const note = new Note({                                         //utiliza do modelo NOTE para criar um novo objeto de NOTA
    content: 'HTML is Easy',
    important: true,
});


note.save().then(result =>{
    console.log(result);                                   
    console.log('note saved!');                                 
    mongoose.connection.close();
})
*/

Note.find({}).then(result =>{
    result.forEach(note =>{
        console.log(note);
    })
    mongoose.connection.close();
})