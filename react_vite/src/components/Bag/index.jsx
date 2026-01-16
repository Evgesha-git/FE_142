import { useEffect, useState } from "react"
import { useParams } from "react-router"

const Bag = () => {
  const [data, setData] = useState(null)

  const { idBag } = useParams()
  // const params = useParams()


  // console.log(params)

  const getdata = async (id) => {
    try {
      const responce = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)

      if (!responce.ok) {
        throw new Error(responce.status)
      }

      const data = await responce.json()
      setData(data)
    } catch (error) {
      console.log(error.message)

    }
  }

  useEffect(() => {
    if (!idBag) return
    getdata(idBag)
  }, [idBag])

  return (
    <div>
      {data && <p>{data.body}</p>}
    </div>
  )
}

export default Bag