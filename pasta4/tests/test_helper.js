const Note = require('../models/note');

const initialNotes = [                                                          
  {
    content: 'HTML is easy',
    important: false,
  },
  {
    content: 'Browser can execute only JavaScript',
    important: true,
  },
]

const nonExistingId = async () =>{                                      //CRIA UM OBJETO ID DE BANCO DE DADOS QUE NAO PERTENCE A NENHUMA NOTA
    const note = new Note({ content: 'willremovethissoon'});
    await note.save();
    await note.deleteOne();
}

const notesInDb = async ()=>{                                          //CHECA AS NOTAS NO BANCO DE DADOS
    const notes = await Note.find({});                                 //BUSCANDO DIRETAMENTE NO BANCO DE DADOS SEM ROTA
    return notes.map(note => note.toJSON());                  
}

module.exports = {
    initialNotes, 
    nonExistingId, 
    notesInDb
}