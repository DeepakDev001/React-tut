import React, { useState } from 'react'

const Counter = () => {
    const  [counter, setCounter]=useState({
        count1:0,
        count2:7
    })


    
    const handleIncrement=()=>{
        setCounter({...Counter, count1: counter.count1+1})
    }

    const handleDecrement=()=>{
        setCounter({...Counter, count2:counter.count2>0 ?counter.count2-1:0})
    }

  return (
    <div>
      <h1>Increment Count{counter.count1}</h1>
      <h1>Increment Count{counter.count2}</h1>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDecrement}>decreemnt</button>
    </div>
  )
}

export default Counter
