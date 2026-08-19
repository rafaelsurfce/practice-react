const app = require('./app');
const config = require('./utils/config');
const logger = require('./utils/logger');

app.listen(config.port, ()=>{
    console.log(`http://localhost:${config.port}`);
});
