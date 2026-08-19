const jwt = require('jsonwebtoken');                
                                                                                            //EXERC 4.20*
const getTokenFrom = request => {
    const authorization = request.get('authorization');
    if (authorization && authorization.startsWith('Bearer')) {
        return authorization.replace('Bearer ', '');
    }
    return null;
}

const autenticar = (request, response, next) => {                                         //EXERC 4.22*  
    console.log("--> Executando middleware de autenticação!");
    try {
        const decodedToken = jwt.verify(getTokenFrom(request), process.env.SECRET);
        if (!decodedToken.id) {
            return response.status(401).json({
                error: 'token invalid'
            })
        }
        request.user = decodedToken;
        next();
    } catch (error) {
        return response.status(401).json({error: 'token invalid or expired'});
    }
}

module.exports = autenticar;