
const Header = (props) => {

  return (
    <div>
      <h1>{props.name}</h1>
      
    </div>
  );
}

const Content = (props) => {
  return (
    <div>
    </div>
  );
}

const Total = (props) => {

  return (
    <div>
      <p> Number of exercises</p>
    </div>
  );
}

const App = () => {
  const course = {
    name: 'Desenvolvimento da aplicação Half Stack',
    parts: [
      {
        name: 'Fundamentos da Biblioteca React',
        exercises: 10
      },
      {
        name: 'Usando props para passar dados',
        exercises: 7
      },
      {
        name: 'Estado de um componente',
        exercises: 14
      }
    ]
  };
  return (
    <div className="App">
      <Header course={course} />
      <Content parts={course} />
      <Total parts={course} />

    </div>
  );
}

export default App;
