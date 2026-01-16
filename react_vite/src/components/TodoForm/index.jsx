import { useContext, useEffect, useRef, useState } from "react"
import { TodoContext } from "../TodoContainer"

const TodoForm = () => {
  const [value, setValue] = useState('')
  const { onAdd } = useContext(TodoContext)

  const firstRender = useRef(true)

  const inputRef = useRef()

  const onSubmit = (e) => {
    e.preventDefault()
    const data = {
      id: crypto.randomUUID(),
      // content: value,
      content: inputRef.current.value,
      check: false
    }
    onAdd(data)
    setValue('')
    inputRef.current.value = ''
  }

  useEffect(() => {
    if (firstRender.current) {
      console.log('Рендер в первый раз')
      firstRender.current = false
    }
  }, [value])

  return (
    <form onSubmit={onSubmit}>
      {/* <input value={value} onChange={(e) => setValue(e.target.value)} /> */}
      <input ref={inputRef} />
    </form>
  )
}

export default TodoForm