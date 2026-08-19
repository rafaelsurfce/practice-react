import { useState, useEffect } from "react";
import Note from "./components/Note";
import Notification from "./components/Notification";
import noteService from './services/nodes';

function App() {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState('')
  const [showAll, setShowAll] = useState(true);
  const [errorMessage, setErrorMessage] = useState('some error happened...');

  const notesToShow = showAll ? notes : notes.filter(note => note.important === true);

  useEffect(() => {
    console.log('effect (efeito)');

    noteService.getAll().then((response) => {
      console.log('promise fulfilled');
      setNotes(response);
    });

  }, []);
  console.log('render (renderiza)', notes.length, 'notes (notas)')


  const addNote = (e) => {
    e.preventDefault();                                   //impede o envio do formulário 
    const noteObject = {                                  //cria um objeto para um nova nota
      content: newNote,
      important: Math.random() < 0.5,                     //nota tem 50% de chance de ser marcada como importante
      id: notes.length + 1,                               //id vai receber o valor do indice da nova nota
    }

    noteService.create(noteObject).then(response => {
      setNotes(notes.concat(response));                   //cria uma copia do array com o novo item adicionado ao final
      setNewNote('');                                       //limpa o valor do estado de newNOTE
    });


  };


  const handleNoteChange = (event) => {
    setNewNote(event.target.value);
  };

  const toggleImportanceOf = (id) => {
    const note = notes.find(note => note.id === id);              //busca a nota que quer modificar com base no ID
    const changedNote = { ...note, important: !note.important }
    //PEGA A COPIA DA NOTA ENCONTRADA NO COMANDO ANTERIOR E MODIFICA SOMENTE O ATRIBUTO "IMPORTANT"

    noteService.update(id, changedNote).then(response => {
      setNotes(notes.map(note => note.id !== id ? note : response));
    }).catch(error =>{
      setErrorMessage(`A nota '${note.content}' já foi excluída do servidor.`);
      setTimeout(()=>{
        setErrorMessage(null);
      }, 5000)
      setNotes(notes.filter(note => note.id !== id));
    });


  }
  return (
    <div className="App">
      <h1>Notes</h1>
      <Notification message={errorMessage} />
      <div>
        <button onClick={() => setShowAll(!showAll)}>   {/* no momento em que o botao é clicado o valor 
                                                            de show all é alterado para o oposto do valor
                                                            atual                                      */}
          show {showAll ? 'important' : 'all'}          {/* verifica o valor de showAll, se TRUE vai im-
                                                            primir SHOW IMPORTANT, se FALSE vai imprimir
                                                            SHOW ALL  */}

        </button>
      </div>
      <ul>
        {notesToShow.map((note) => <Note key={note.id} note={note} toggleImportance={() => toggleImportanceOf(note.id)} />)}
      </ul>
      <form onSubmit={addNote}>
        <input value={newNote} onChange={handleNoteChange} />        {/*toda vez que a entrada é modificada a função registrada no
                                                                       no onChange é executada*/}
        <button type="submit">Save</button>

      </form>
    </div>
  );
}

export default App;
