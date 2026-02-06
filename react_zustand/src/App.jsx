import { useState } from 'react'
import './App.css'
import { useCounter } from './store'
import CounterButtons from './CounterButtons'

function App() {
  const { counter } = useCounter()

  console.log(useCounter());
  

  return (
    <>
      <h1>Vite + React + Zustand</h1>
      <div className="card">
        <p >
          count is {counter}
        </p>
      </div>
      <CounterButtons />
    </>
  )
}

export default App
