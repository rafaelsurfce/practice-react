const jwt = require('jsonwebtoken');


const getTokenFrom = request =>{
    const authorization = request.get('authorization');                                             //busca o cabeçalho: Lê o valor do header Authorization da requisição
    if(authorization && authorization.startsWith('Bearer ')){                                       //Valida o formato: Verifica se o cabeçalho existe e se começa exatamente com a expressão 'Bearer '.  
        return authorization.replace('Bearer ', '')                                                 //remove o prefixo 'Bearer ' da string, retornando apenas a chave pura
    }
    return null   

}

const autenticar = (request, response, next)=>{
    console.log("--> Executando middleware de autenticação!");
    try{
        const decodedToken = jwt.verify(getTokenFrom(request), process.env.SECRET);
        console.log("Token decodificado com sucesso:", decodedToken);
        if(!decodedToken.id){
            return response.status(401).json({
                error: 'token invalid'
            })
        }
        request.user = decodedToken;
        next();

    }catch (error){
        return response.status(401).json({error: 'token invalid or expired'})
    }

}


module.exports = autenticar;