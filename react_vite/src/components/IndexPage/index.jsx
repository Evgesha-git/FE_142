import { Link } from "react-router"

const IndexPage = () => {
  return (
    <div>
      <ul>
        <li>
          <Link to={'todos'}>Todo</Link>
        </li>
        <li>
          <Link to={'cataog'}>Catalog</Link>
        </li>
      </ul>
    </div>
  )
}

export default IndexPage