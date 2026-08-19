const mongoose = require('mongoose');
const supertest = require('supertest');
const helper = require('./test_helper')
const app = require('../app');
const api = supertest(app);
const Note = require('../models/note');





beforeEach(async () => {
  await Note.deleteMany({});                                                         //APAGA O BANCO DE DADOS
  
  const noteObjects = helper.initialNotes.map(note => Note(note));                  /* PEGA CADA NOTA E TRANSFORMA EM UM OBJETO
                                                                                       NOTE MONGOOSE
                                                                                     */
  const promisseArray = noteObjects.map(note => note.save());                        // É CRIADA UM ARRAY DE PROMESSAS COM O METODO SAVE
  await Promise.all(promisseArray);                                                 /* PEGA O ARRAY DE PROMESSAS COM O METODO A SER SALVO
                                                                                       E FAZ SOMENTE UM SOLICITAÇÃO ASSINCRONA PARA SALVAR
                                                                                       QUANDO TODAS AS PROMESSAS SÃO RESOLVIDAS.
                                                                                    */
  console.log('done');
});                                                                                 /*FAZ COM QUE O BANCO DE DADOS ESTEJA SEMPRE NO ESTADO INICIAL
                                                                                      ANTES DE CADA TESTE.
                                                                                     */

describe('when there is initially some notes saved', ()=>{

  test('as notas são retornadas em formato JSON', async () => {
  await api.get('/api/notes')                                                     //FAZ A REQUISIÇÃO 
    .expect(200)                                                                    //VERIFICA SE O CÓDIGO DE STATUS É 200
    .expect('Content-Type', /application\/json/);                                  /*VERIFICA SE O CABEÇALHO TA CONFIGURADO
                                                                                      CONFORME FORMATO DESEJADO, NESSE CASO
                                                                                      "APPLICATION/JSON".
                                                                                    */
}, 10000);                                                                          /*TEMPO DES TESTE CONFIGURADO PARA 100 SEGUNDOS
                                                                                      GARANTE QUE O TESTE NAO FALHE POR QUESTÃO DE
                                                                                      TEMPO
                                                                                     */
test('all notes are returned', async () => {
  const response = await api.get('/api/notes');                                    //EXTRAI AS NOTAS DO BANCO DE DADOS

  expect(response.body).toHaveLength(helper.initialNotes.length);                  //VERIFICA SE TODAS AS NOTAS FORAM CARREGADAS
});


test('UMA NOTA ESPECIFICA ESTÁ ENTRE AS DEVOLVIDAS', async () => {
  const response = await helper.notesInDb();

  const notes = response.map(r => r.content);
  expect(notes).toContain('Browser can execute only JavaScript')                  //VERIFICA SE ALGUMA NOTA TEM O CONTENT ESPERADO
});

});

describe('viewing a specific note', ()=>{
  test('a specific note can be viewed', async ()=>{
  const notes = await helper.notesInDb();                                           //BUSCA TODAS AS NOTAS DIRETAMENTE DO BD

  const result = await api.get(`/api/notes/${notes[0].id}`)      
  .expect(200).expect('Content-Type', /application\/json/);                         /*CONSULTA UMA NOTA ESPECIFICA USANDO ID
                                                                                      E ESPERA O CODIGO E CABEÇALHO CORRETO
                                                                                    */
  expect(result.body).toEqual(notes[0]);                                            /*VERIFICA SE A EXPECTATIVA CONDIZ COM O
                                                                                      ESPERADO
                                                                                    */

                                                                                    })

})

describe('addition of a new note', ()=>{
  test('a valid note can be added', async () => {                                     /*ADICIONA UMA NOVA NOTA, VERIFICA SE O NÚMERO DE NOTAS
                                                                                      AUMENTOU E SE A NOVA NOTA ESTÁ NA LISTA
                                                                                    */
  const newNote = {                                                                   
    content: 'async/await simplifies making async calls',                           
    important: true,
  }

  await api.post('/api/notes')
  .send(newNote)
  .expect(201)
  .expect('Content-Type', /application\/json/);


  const request = await helper.notesInDb();
  expect(request).toHaveLength(helper.initialNotes.length +1);

  const contents = request.map(r => r.content);
  expect(contents).toContain('async/await simplifies making async calls');

  

});

test('note without content is not added', async ()=>{
                                                                                    /* TESTA SE O SISTEMA RECUSA NOTAS SEM CONTEUDO
                                                                                       E SE O NUMERO DE NOTAS RETORNADAS CONTINUA O
                                                                                       MESMO
                                                                                    */
  const newNote = {
    important: true
  }

  await api
  .post('/api/notes')
  .send(newNote)
  .expect(400);


  const request = await helper.notesInDb();

  expect(request).toHaveLength(helper.initialNotes.length);
});

})

describe('deletion of a note', ()=>{
  test('a note can be deleted', async () =>{
  const notes = await helper.notesInDb();                                           //BUSCA TODAS AS NOTAS DIRETAMENTE DO BD

  await api
  .delete(`/api/notes/${notes[0].id}`)
  .expect(204);                                                                     /*BUSCA A NOTA POR MEIO DE UM ID E DELETA
                                                                                      ELA USANDO A ROTA. ESPERA-SE UM CÓDIGO 
                                                                                      DE STATUS 204
                                                                                    */
  const notesAtt = await helper.notesInDb();                                        // VOLTA A BUSCAR TODAS AS NOTAS SALVAS NO BD
                                                                                    
  expect(notesAtt).toHaveLength(helper.initialNotes.length - 1);                      /* VERIFICA SE A QUANTIDADE DE NOTAS RECEBIDAS
                                                                                        CORRESPONDE AO NOVO TAMANHO
                                                                                     */
}, 10000);


})










afterAll(async () => {
  await mongoose.connection.close();                                              //ENCERRA A CONEXÃO COM O MONGODB
})