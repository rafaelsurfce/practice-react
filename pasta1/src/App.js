//descrito num novo componente
const Hello = (props) => {
  console.log(props);
    return (
    <div>
      <p>Olá {props.nome}, você tem {props.idade} anos</p>
    </div>

  );
}




const App = () => {

  //Propriedades do componente App
  const nome = "Lucas";
  const idade = 26;

  return (
    <div className="App">
      <h1>Olá Mundo! </h1>
      <Hello nome ='Kauã' idade="20"/>         {/*usando um componente dentro de outro*/}
      <Hello nome={nome} idade={idade}/>       {/** */}
    </div>
  );
}

export default App;
