import { useState, useEffect } from "react";
import List from "./components/List";
import Form from "./components/Form";
import Filter from "./components/Filter";
import personService from "./services/persons";
import Notification from "./components/Notification";

function App() {
  const [contacts, setContacts] = useState([]);
  const [newContact, setNewContato,] = useState({
    newName: '',
    newTelefone: '',
  });
  const [pesquise, setPesquise] = useState('');
  const [sucessMessage, setSucessMessage] = useState('');



  useEffect(() => {

    personService.getAll().then(response => {
      setContacts(response);
    });

  }, []);


  const addContact = (event) => {
    event.preventDefault();

    const consult = contacts.filter(contact => contact.name === newContact.newName);
    if (consult.length > 0) return alert(`${newContact.newName} já foi adicionado à lista telefônica`);

    const objectContact = {
      name: newContact.newName,
      telefone: newContact.newTelefone,
      id: String(contacts.length + 1),
    }

    personService.create(JSON.stringify(objectContact)).then((response) => {
      setContacts(contacts.concat(response));
      setSucessMessage(`Added ${objectContact.name}`);
      setTimeout(() => { 
        setSucessMessage(null);
      }, 5000)
    })

    setNewContato({
      newName: '',
      newTelefone: ''
    });
  }

  const deleteContact = (id, name) => {

    window.confirm(`Deseja deletar o Contato ${name}`) ? personService.deleteContact(id).then(response => setContacts(contacts.filter(contact => contact.id !== id))) : console.log('contato não excluido');
  }

  const handleNewContactChange = (event) => {
    const { name, value } = event.target;

    const contact = {
      ...newContact,
      [name]: value
    }
    setNewContato(contact);

  };

  const handlePesquiseChange = (event) => {
    setPesquise(event.target.value);
    const result = contacts.find(contact => newContact.newName === pesquise);
    console.log(result);

  };


  return (
    <div className="App">
      <h1>PhoneBook</h1>
      <Notification message={sucessMessage} />
      <Filter pesquise={pesquise} onChange={handlePesquiseChange} />
      <Form submit={addContact} valueName={newContact.newName} valueTelefone={newContact.newTelefone} onChange={handleNewContactChange} />
      <List contacts={contacts} actionDelete={deleteContact} />
    </div>
  );
}

export default App;
