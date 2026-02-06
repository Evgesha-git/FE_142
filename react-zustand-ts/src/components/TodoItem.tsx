import type { FC } from 'react'
import { useTodo, type Todo } from '../store'

type TodoItemProps = {
  data: Todo
}

const TodoItem: FC<TodoItemProps> = ({ data }) => {
  const { checked, removeTodo } = useTodo()

  return (
    <div style={{
      display: 'flex',
      gap: '8px',
      alignItems: 'center'
    }}>
      <div
        onClick={() => checked(data.id)}
        style={{
          display: 'flex',
          gap: '16px'
        }}
      >
        <div>
          <input type='checkbox' checked={data.done} />
        </div>
        {data.title}
      </div>
      <button onClick={() => removeTodo(data.id)}>Remove</button>
    </div>
  )
}

export default TodoItem