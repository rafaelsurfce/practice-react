require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const errorHandler = require('./middleware/error');
const app = express();
const Person = require('./models/person');

app.use(cors());
app.use(express.json());
app.use(morgan('tiny'));
app.use(express.static('build'));
app.use(errorHandler);


app.get('/', (req, res) => {
  res.send('<h1> Hello Word </h1>');
});

app.get('/info', (req, res, next) => {

  Person.find({}).then(persons => {
    const time = new Date();
    res.send(`<p>Phonebook has info for ${persons.length} people</p> </br> ${time} `);
  }).catch(error => next(error));

});


app.get('/api/persons', (req, res, next) => {
  Person.find({}).then(persons => {
    res.json(persons)
  }).catch(error => next(error));
});



app.get('/api/persons/:id', (req, res) => {
  Person.findById(req.params.id).then(result => {
    res.json(result);
  }).catch(error => next(error));

});


app.delete('/api/persons/:id', (req, res) => {
  Person.findByIdAndDelete(req.params.id).then(result => {
    res.status(204).end();
  }).catch(error => next(error));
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

  }).catch(error => {
        next(error)});






});

const port = process.env.PORT || 3001;

app.listen(port, () => {
  console.log(`Acesse: http://localhost:${port}`);
});