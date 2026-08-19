require('dotenv').config();

const port = process.env.PORT;
const urlMongo = process.env.NODE_ENV === 'test' ? process.env.TEST_MONGODB_URL:process.env.MONGODB_URL;


module.exports = {
    port, 
    urlMongo
}
