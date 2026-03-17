import { useState, useEffect } from "react";
import countriesService from "./services/countries";

function App() {

  const [contrie, setContrie] = useState([]);

  useEffect(()=>{
    countriesService.getAll(contrie).then((response)=>{
      setContrie(response);
    }
      
    );

    if(!contrie){
      console.log(contrie);
    }
    else{
      console.log('SEM PAÍS DIGITADO');
    }
  },[contrie])

  const submit = (event) => {
    event.preventDefault();
    setContrie(event.target.value);
  }


  return (
    <div className="App">
      <form onSubmit={submit}>
        find countries <input type="text" name={contrie}/>
      </form>
      <div>
      
      </div>
    </div>
  );
}

export default App;
