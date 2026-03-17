import { useState } from "react";


const FraseDay = (props) => {
  return(
    <div>
      <p>{props.frase}</p>
      <p>{props.votos}</p>
    </div>
  );
}

const Botao = (props) =>{

  return(
    <div>
      <button onClick={props.action}> {props.text}</button>
    </div>
  );
}

const Result = (props) =>{
  return(
    <div>
      <h1>Anecdote with most votes</h1>
      <p>{props.maior}</p>
      <p>{props.maisVotado}</p>
    </div>
  )

}

function App() {
  const anecdotes = [
    'Se fazer algo dói, faça isso com mais frequência.',
    'Contratar mão de obra para um projeto de software que já está atrasado, faz com que se atrase mais ainda!',
    'Os primeiros 90% do código correspondem aos primeiros 10% do tempo de desenvolvimento... Os outros 10% do código correspondem aos outros 90% do tempo de desenvolvimento.',
    'Qualquer tolo escreve código que um computador consegue entender. Bons programadores escrevem código que humanos conseguem entender.',
    'Otimização prematura é a raiz de todo o mal.',
    'Antes de mais nada, depurar é duas vezes mais difícil do que escrever o código. Portanto, se você escrever o código da forma mais inteligente possível, você, por definição, não é inteligente o suficiente para depurá-lo.',
    'Programar sem o uso extremamente intenso do console.log é o mesmo que um médico se recusar a usar raio-x ou testes sanguíneos ao diagnosticar pacientes.',
    'A única maneira de ir rápido é ir bem.'
  ];

  const [select, setSelect] = useState(0);
  const [votos, setVotos] = useState([0, 0, 0, 0, 0, 0, 0, 0]);
  const escolha = () => {
    const aleatorio = Math.floor(Math.random() * anecdotes.length);
    setSelect(aleatorio);
  }

  
  function maior() {
    const maioresVotos = anecdotes[votos.indexOf(Math.max(...votos))];
    return maioresVotos 
  }

  const vote = () => {
    const novoVoto = [...votos];
    novoVoto[select] += 1;
    setVotos(novoVoto);
    console.log(novoVoto);
  }


  return (
    <div className="App">
      <h1>Anecdote of the day</h1>
      <FraseDay frase={anecdotes[select]} votos={votos[select]} />

      <Botao action={vote} text={"vote"}/>
      <Botao action={escolha} text = {"next anecdote"}/>
      <Result maior={maior()} maisVotado={Math.max(...votos)}/>

    </div>
  );
}

export default App;
