import { useEffect, useState } from "react"
import { Link, Outlet } from "react-router"

const Bags = () => {
  const [items, setItems] = useState([])

  const getData = async () => {
    try {
      const responce = await fetch('https://jsonplaceholder.typicode.com/posts')

      if (!responce.ok) {
        throw new Error(responce.status)
      }

      const data = await responce.json()
      setItems(data)
    } catch (error) {
      console.log(error.message)

    }
  }

  useEffect(() => {
    getData()
  }, [])

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr 4fr'
    }}>
      <div>
        {items.map(item => (
          <div key={item.id}>
            <Link to={item.id.toString()}>{item.title}</Link>
          </div>
        ))}
      </div>
      <Outlet />
    </div>
  )
}

export default Bags