import type { FC } from 'react'
import { useTodo } from '../store'
import TodoItem from './TodoItem'

const TodoList: FC = () => {
  const { todos, reset } = useTodo()

  return (
    <div>
      {todos.map(item => <TodoItem data={item} key={item.id} />)}
      <button onClick={reset}>Reset</button>
    </div>
  )
}

export default TodoList