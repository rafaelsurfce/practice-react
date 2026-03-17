import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
//import axios from 'axios';

/*
const notes = [

  {
    id: 1,
    content: 'html é fácil',
    important: true
  },

  {
    id: 2,
    content: 'O navegador só pode executar JavaScript',
    important: false
  },

  {
    id: 3,
    content: 'GET e POST são os métodos mais importantes do PROTOCOLO HTTP',
    important: true
  },


];
*/



/*
  como nesse caso o endereço requisitado existe, o resultado da promisse deve ser
  fulfilled OPERAÇÃO CONCLUÍDA E BEM-SUCEDIDA
*/
//axios.get('http://localhost:3001/foobar').then((response) => {
// console.log(response);
//}).catch(err =>console.log(err));
/*
  nesse caso é feita uma requisição a um endereço inexistente e o resultado da PROMISE
  retorna REJECTED OPERAÇÃO FALHADA

*/



ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <App  />
    </React.StrictMode>
  );

