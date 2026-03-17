import axios from 'axios';

const baseUrl = 'https://restcountries.com/v3.1/alpha'
const getAll = (countrie) =>{
   const request = axios.get(`${baseUrl}/${countrie}`);
    return request.then(response => response.data)
}


export default{
    getAll
}