import { useState } from 'react'

import './App.css'

function App() {
  let [count, setCount] = useState(0)

const addValue=()=>{
  if(count<20){
setCount(count+1);
  }
  
}

const removeValue=()=>{
  if(count>0){
setCount(count-1);
}

  }
  

  return (
    <>
<h1>Chai aur React</h1>
<h2>Counter</h2>
<button onClick={addValue}>Add Value {count}</button>
<button onClick={removeValue}>Decrese Value {count}</button>
      </>
      )  
        
}
export default App
