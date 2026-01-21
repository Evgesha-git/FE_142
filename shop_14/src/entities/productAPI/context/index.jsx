import { createContext, useEffect, useState } from "react"

export const ProductContext = createContext()

export const ProductContextProvider = ({ children }) => {
  const [products, setProducts] = useState([])

  const getData = async () => {
    try {
      const responce = await fetch('https://fakestoreapi.com/products')

      if (!responce.ok) {
        throw new Error(responce.status)
      }

      const data = await responce.json()
      setProducts(data)
    } catch (error) {
      console.log(error.message)
    }
  }

  const getProductById = (id) => {
    const product = products.find(item => item.id === id)
    return product
  }

  useEffect(() => {
    getData()
  }, [])

  return (
    <ProductContext value={{ products, getProductById }}>
      {children}
    </ProductContext>
  )
}
