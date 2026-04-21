require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const app = express();
const Person = require('./models/person');

app.use(cors());
app.use(express.json());
app.use(morgan('tiny'));
app.use(express.static('build'));



app.get('/', (req, res) => {
  res.send('<h1> Hello Word </h1>');
});

app.get('/info', (req, res) => {
  const time = new Date();
  res.send(`<p>Phonebook has info for ${persons.length} people</p> </br> ${time} `);
});


app.get('/api/persons', (req, res) => {
  Person.find({}).then(persons => {
    res.json(persons)
  })
});



app.get('/api/persons/:id', (req, res) => {

});


app.delete('/api/persons/:id', (req, res) => {
  const id = Number(req.params.id);
  persons = persons.filter(person => person.id !== id);
  res.status(204).end();
});


app.post('/api/persons', (req, res) => {
  const person = req.body;

  if (!person) {
    return res.status(400).json({
      error: 'Necessário informar um contato para adicionar '
    });
  }

  if (!person.name || !person.number) {
    return res.status(400).json({
      error: 'Para que o contato sejá adicionado é necessário informar nome e número'
    });
  }

  const consultPerson = Person.findOne({ name: person.name }).then(result => {

    if (result) {
      return res.status(400).json({
        error: 'o nome deve ser exclusivo'
      });
    }

    const newPerson = new Person({
      name: person.name,
      phone: person.number,

    });
    newPerson.save().then((savedPerson => {
      res.json(savedPerson);
    }))

  });






});

const port = process.env.PORT || 3001;

app.listen(port, () => {
  console.log(`Acesse: http://localhost:${port}`);
});