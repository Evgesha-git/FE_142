import TodoItem from "../TodoItem"

const TodoList = ({ list }) => {
  return (
    <ul>
      {list.map(item => <TodoItem data={item} />)}
    </ul>
  )
}

export default TodoList