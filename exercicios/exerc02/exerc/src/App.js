import { useState } from "react";

const Botao = (props) => {
  
  return (
    <div>
      <button onClick={props.onClick}>{props.texto}</button>
    </div>
  );
}

const Display = (props) => {

  if (props.bad + props.neutral + props.good === 0) {
    return (
      <div>
        <h1>statistics</h1>
        <p>No Feedback give</p>
      </div>
    )
  }
  return (
    <div>
      <h1>statistics</h1>
      <table>
        <tbody>
          <td>
            <tr>Good</tr>
            <tr>neutral</tr>
            <tr>bad</tr>
            <tr>all</tr>
            <tr>average</tr>
            <tr>positive</tr>
          </td>
          <td>
            <tr>{props.good}</tr>
            <tr>{props.neutral}</tr>
            <tr>{props.bad}</tr>
            <tr>{props.bad + props.neutral + props.good}</tr>
            <tr>{(props.bad + props.neutral + props.good) / 3}</tr>
            <tr>{((props.bad + props.neutral + props.good) * props.good) / 100}</tr>
          </td>
        </tbody>
      </table>
    </div>
  )
}

function App() {

  const [cliques, setCliques] = useState({
    good: 0,
    neutral: 0,
    bad: 0
  });


  const handleGood = () => {
    const novoClique = {
      ...cliques,
      good: cliques.good + 1,
    }
    setCliques(novoClique);
  }
  const handleNeutral = () => {
    const novoClique = {
      ...cliques,
      neutral: cliques.neutral + 1,
    }
    setCliques(novoClique);
  }

  const handleBad = () => {
    const novoClique = {
      bad: cliques.bad + 1,
      neutral: cliques.neutral,
      good: cliques.good
    }

    setCliques(novoClique);

  }


  return (
    <div className="App">
      <h1>Give Feedback</h1>
      <Botao onClick={handleGood} texto={"Good"} />
      <Botao onClick={handleNeutral} texto={"neutral"} />
      <Botao onClick={handleBad} texto={"bad"} />
      <Display good={cliques.good} neutral={cliques.neutral} bad={cliques.bad} cliques={cliques} />
    </div>
  );
}

export default App;
