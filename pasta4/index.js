//const http = require('http');                                       importa módulo
const config = require('./utils/config');
const logger = require('./utils/logger');
const app = require('./app');



/*app.listen(3000, ()=>{
    console.log(`Acesse: http://localhost:3000`);
});*/

app.listen(config.PORT, () => {
    logger.infor(`Acesse: http://localhost:${config.PORT}`);
})


/*const app = http.createServer((request, response) =>{                 Usa o metodo CREATESERVER DO módulo importado
                                                                        para criar um servidor WEB  
    response.writeHead(200, {'Content-type': 'text/plain'});        
    response.end(JSON.stringify(notes));                            Transforma os objetos JavaScript em formato JSON e envia ao servidor 
});*/




/*app.listen(3000);                                                    faz com que o servidor receba requisições na porta 3001
console.log("Acesse o servidor: http://localhost:3000");  */