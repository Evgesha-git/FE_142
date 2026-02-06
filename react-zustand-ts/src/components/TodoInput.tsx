import { useState, type FC } from 'react'
import { useTodo, type Todo } from '../store'

const TodoInput: FC = () => {
  const [text, setText] = useState<string>('')
  const { setTodo } = useTodo()

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault()
    if (!text.trim().length) return
    const todo: Todo = {
      done: false,
      id: crypto.randomUUID(),
      title: text
    }
    setTodo(todo)
    setText('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button type='submit'>Add</button>
    </form>
  )
}

export default TodoInput