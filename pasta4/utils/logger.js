const infor = (...params) =>{
    if(process.env.NODE_ENV !== 'test') console.log(...params);
}

const error = (...params) =>{
    if(process.env.NODE_ENV !== 'test') console.log(...params);
}

module.exports = {
    infor, error
}