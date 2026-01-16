import { Link, Outlet } from "react-router"

const Catalog = () => {
  return (
    <div>
      <ul>
        <li>
          <Link to={'bags'}>bags</Link>
        </li>
        <li>
          <Link to={'shoes'}>shoes</Link>
        </li>
      </ul>
      <Outlet />
    </div>
  )
}

export default Catalog