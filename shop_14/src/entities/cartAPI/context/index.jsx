import { createContext, useEffect, useState } from "react"

export const CartContext = createContext()

export const CartContextProvider = ({ children }) => {
  const [cart, setCart] = useState([])

  const setToCart = (id) => {
    const index = cart.findIndex(item => item.id === id)

    if (index !== -1) return

    const cartItem = {
      id,
      count: 1
    }

    setCart([...cart, cartItem])
  }

  const increase = (id) => {
    const newCart = cart.map(item => {
      if (item.id === id) {
        item.count += 1
        return item
      } else {
        return item
      }
    })

    setCart(newCart)
  }

  const decrease = (id) => {
    const newCart = cart.map(item => {
      if (item.id === id) {
        item.count -= 1
        if (item.count > 0) {
          return item
        } else {
          return null
        }
      } else {
        return item
      }
    }).filter(item => item)

    setCart(newCart)
  }

  const setCount = (id, value) => {
    const newCart = cart.map(item => {
      if (item.id === id) {
        item.count = Number(value)
        return item
      } else {
        return item
      }
    })

    setCart(newCart)
  }

  return (
    <CartContext value={{ cart, setToCart, increase, decrease, setCount }}>
      {children}
    </CartContext>
  )
}
