import { observer } from 'mobx-react-lite'
import './App.css'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import { useEffect, useState } from 'react'
import store from './store/mobXStore'

function App() {
  const [key, setKey] = useState<string>('')

  enum TestEnum {
    a,
    b,
    c
  }

  // type a = {
  //   a: number,
  //   b: string
  // }

  // type Reducer = Record<string, a>

  // enum Map {
  //   a = 'a',
  //   b = 'b',
  //   c = 'c'
  // }

  // const testEnum = {
  //   0: 'a',
  //   1: 'b',
  //   2: 'c'
  // }

  useEffect(() => {
    if (!key.trim().length) return
    if (!isNaN(+key)) {
      console.log(TestEnum[+key])
    }
  }, [key])

  return (
    <>
      <input type='text' value={key} onChange={(e) => setKey(e.target.value)} />
      <button onClick={() => store.getProductsOnliner()}>Получать данные</button>
      <TodoInput />
      <TodoList />
      {store.products.map(item => (
        <div>
          <p>{item.name}</p>
          {item.prices &&
            <div>
              <div>
                <p>{item.prices.price_min.amount}</p>
                <p>{item.prices.price_min.currency}</p>
              </div>
              <div>
                <p>{item.prices.price_max.amount}</p>
                <p>{item.prices.price_max.currency}</p>
              </div>
            </div>
          }
        </div>
      ))}
    </ >
  )
}

export default observer(App)
