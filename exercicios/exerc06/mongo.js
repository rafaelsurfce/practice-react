const mongoose = require('mongoose');

const password = process.argv[2];

const url = `mongodb+srv://fullstack:${password}@cluster0.zrrjacj.mongodb.net/phonebookApp?appName=Cluster0`;

mongoose.set('strictQuery', false);

mongoose.connect(url);

const personSchema = new mongoose.Schema({
    name: String,
    phone: String,
})

const Person = mongoose.model('Person', personSchema);

if (process.argv.length === 5) {
    const person = new Person({
        name: process.argv[3],
        phone: process.argv[4]
    })

    person.save().then(result => {
        console.log(`added ${result.name} number ${result.phone} to phonebook`);
        mongoose.connection.close();
    })
} else if (process.argv.length === 3) {
    Person.find({}).then(result => {
        result.forEach(person => {
            console.log(person);
        })
        mongoose.connection.close();
    })
}else{
    mongoose.connection.close();
}