import { useState } from "react";                 //biblioteca usada para criar o estado da aplicação

function Exibir({contador}) {
  return (
    <div>{contador}</div>
  );
}

function Botao({handleAction, acao}){
  return(
    <div>
      <button onClick={handleAction}>
        {acao}
      </button>
    </div>
  )
}



function App() {
  let [contador, setContador] = useState(0);      /*É utilizado destructor para atribuir as propriedades da função
                                                    após adicionar o estado ao componente
                                                  */
                                                  // contador armazena o estado inicial que nesse caso é zero
                                                  /* setContador é a função que altera o estado, 
                                                     essa quando é executada o componente é renderizado*/
                                                  // essas hooks só podem ser chamadas dentro do corpo de um componente

  const handleClique = () => setTimeout(()=>(setContador(contador+1)), 1000);
  const handleReset = () => setContador(0);

  
  return (
    <div className="App">
      <Exibir contador={contador}/>
      <Botao handleAction={handleClique} acao={"mais+"}/>
      <Botao handleAction={handleReset} acao={"Zerar"}/>
     
     
    </div>
  );
}

export default App;
