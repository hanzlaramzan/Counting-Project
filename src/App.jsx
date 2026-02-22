import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  let [counter, setCounter] = useState(0)

//  let counter = 5

  const addValue = () =>{
    console.log("add");
    // counter = counter + 1;
    setCounter(counter + 1);
  }

  const removeValue = () =>{
    setCounter(counter -1)
  }

  return (
    <>
      <h1>Counter Project</h1>
      <h2>Counter value: {counter} </h2>

      <button style={{background:"blue"}}  onClick={addValue}>Add value</button>
      <br />
      <button style={{marginTop:"20px", background:"red"}} onClick={removeValue}>Remove value</button>
    </>
  )
}

export default App
