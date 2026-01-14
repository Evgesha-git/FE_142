import { useEffect, useState } from 'react'
import './App.css'

const Input = (props) => {
  const { a, b, c, children } = props

  return (
    <div>
      <div />
      <p>If a framework is not a good fit for your project, you prefer to build your own framework, or you just want to learn the basics of a React app you can build a React app from scratch.</p>
      <p>{a} + {b} = {a + b}</p>
      <p>{c}</p>
      {children}
    </div>
  )
}

const LiveCompomponent = ({ count }) => {
  const [list, setList] = useState('')

  useEffect(() => {
    console.log(list)
    console.log(count)

  }, [count])

  useEffect(() => {
    console.log('Компонент отрисован')

    return () => console.log('Компонент удален')
  }, [])

  return (
    <div>
      <button onClick={() => setList(list + count)}>Добавить</button>
      <p>Наш компонет</p>
      <p>{count}</p>
      <p>{list}</p>
    </div>
  )
}

/**
 * 
 * @param {{onClose: () => void}} param0 
 * @returns {JSX.Element}
 */
const Modal = ({ onClose }) => {
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [error, setError] = useState('')

  const getData = async () => {
    try {
      const responce = await fetch('https://jsonplaceholder.typicode.com/users')

      if (!responce.ok) {
        throw new Error(responce.status)
      }

      const data = await responce.json()

      setData(data)
    } catch (error) {
      setError(error.message)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    getData()

    return () => setData([])
  }, [])

  return (
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, top: 0 }}>
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          background: '#fff',
          padding: '20px',
          borderRadius: '8px',
          minWidth: '400px',
          minHeight: '400px',
          color: '#000'
        }}>
        <button
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px'
          }}
          onClick={onClose}
        >Close</button>
        {isLoading && <p>Идет загрузка...</p>}
        {(!isLoading && !!error.length) && <p>{error}</p>}
        {(!isLoading && !error.length) &&
          data.map(item => <p key={item.id}>{item.username}</p>)
        }
      </div>
    </div>
  )
}

function App() {
  const [count, setCount] = useState(0)
  const [open, setOpen] = useState(false)


  return (
    <>
      {/* <Input a={1} b={2} c='text' >
        <p>Переданный потомок</p>
        <p>Переданный потомок</p>
        <p>Переданный потомок</p>
        <p>Переданный потомок</p>
        <p>Переданный потомок</p>
        <p>Переданный потомок</p>
        <p>Переданный потомок</p>
      </Input> */}
      {(count > 1 && count < 10) &&
        <LiveCompomponent count={count} />
      }
      <div className="card">
        {/* <button onClick={() => {
          count - 1
          console.log(count)
        }}>-</button> */}
        <button onClick={() => setOpen(true)}>Open</button>
        <button onClick={() => setCount(count - 1)}>-</button>
        {count}
        <button onClick={() => setCount(count + 1)}>
          +
        </button>
      </div>
      {open && <Modal onClose={() => setOpen(false)} />}
    </>
  )
}

export default App
