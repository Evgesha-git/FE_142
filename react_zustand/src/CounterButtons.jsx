import { useCounter } from "./store"

const CounterButtons = () => {
  const { increase, decrease, clearCounter } = useCounter()

  return (
    <div className="card">
      <button onClick={decrease}>
        -
      </button>
      <button onClick={clearCounter}>
        reset
      </button>
      <button onClick={increase}>
        +
      </button>
    </div>
  )
}

export default CounterButtons