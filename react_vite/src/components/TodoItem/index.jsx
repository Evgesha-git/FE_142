import { useContext } from "react"
import { TodoContext } from "../TodoContainer"
import { useNavigate } from "react-router"

const TodoItem = ({ data }) => {
  const { onCheck } = useContext(TodoContext)
  const navigate = useNavigate()

  return (
    <li onClick={() => {
      if (data.check) {
        navigate('/cataog/bags')
      } else {
        onCheck(data.id)
      }
    }}
      style={{
        textDecoration: data.check ? 'line-through' : ''
      }}
    >
      {data.content}
    </li>
  )
}

export default TodoItem