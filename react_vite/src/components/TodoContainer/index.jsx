import { createContext, useState } from "react"
import TodoForm from "../TodoForm"
import TodoItem from "../TodoItem"
import TodoList from "../TodoList"

export const TodoContext = createContext(null)

const TodoContainer = () => {
  const [todos, setTodos] = useState([])

  const onCheck = (id) => {
    setTodos(todos.map(item => {
      if (item.id === id) {
        item.check = !item.check
        return item
      } else {
        return item
      }
    }))
  }

  const onAdd = (todo) => {
    setTodos([...todos, todo])
  }

  return (
    <TodoContext value={{ onCheck, onAdd }}>
      <div>
        <h2>Список задач</h2>
        <TodoForm />
        <TodoList list={todos} />
      </div>
    </TodoContext>
  )
}

export default TodoContainer