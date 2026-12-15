import { useEffect, useState } from 'react'
import './App.css'

function App() {
  return (
    <> <AdviceApp></AdviceApp></>
  )
}
const AdviceApp =()=> {
  const [advice,setAdvice]=useState("Please wait...")
  const [count,setCount]=useState(0)
  async function getAdvice(){
    const res = await fetch("https://api.adviceslip.com/advice")
    const data= await res.json();
    setAdvice(data.slip.advice);
    setCount((c)=>c+1);
  }
  useEffect(function(){
    getAdvice()
  },[]);
  return <div>
    <div>
      <h3>{advice}</h3>
      <button onClick={getAdvice}>Get Advice</button>
      <p>You have read <b> {count} </b> pieces of advice.</p>
    </div>
  </div>
}

export default App
