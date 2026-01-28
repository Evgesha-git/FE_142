import { Link } from 'react-router'
import style from './header.module.css'
import { observer } from 'mobx-react-lite'
import { cartStore } from '../../entities/cartAPI'
import { useEffect, useState } from 'react'
import { productStore } from '../../entities/productAPI/store'
import { formatPrice } from '../../shared/utils/firmatPrice'
// import { useContext } from 'react'
// import { CartContext } from '../../entities/cartAPI/context'

const Header = () => {
  const [price, setPrice] = useState(0)
  const [count, setCount] = useState(0)
  // const { cart } = useContext(CartContext)

  const getData = async () => {
    try {
      if (!productStore.items.length) {
        await productStore.findAll()
      }
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message)
      }
    }
  }

  useEffect(() => {
    getData()
  }, [])

  useEffect(() => {
    if (!productStore.items.length) return

    const price = cartStore.items.reduce((acc, item) => {
      /** @type {import('../../entities/productAPI/store').Product} */
      const product = productStore.productById[item.id]
      if (!product) return acc

      const productPrice = product.price * item.count
      acc = acc + productPrice
      return acc
    }, 0)

    const count = cartStore.items.reduce((acc, item) => acc += item.count, 0)

    setCount(count)
    setPrice(price)
  }, [productStore.items, JSON.stringify(cartStore.items)])

  return (
    <div className={style.headerCountainer}>
      <header className={style.header}>
        <div className={style.logo}>
          <Link to={'/'}>
            <img src='https://placehold.co/40' />
          </Link>
        </div>
        <nav className={style.nav}>
          <ul className={style.navList}>
            <li><Link className={style.navLink} to={'/'}>Домашняя страница</Link></li>
            <li><Link className={style.navLink} to={'/catalog'}>Каталог</Link></li>
            <li><Link className={style.navLink} to={'/about'}>О нас</Link></li>
            <li><Link className={style.navLink} to={'/cart'}>Корзина</Link></li>
          </ul>
        </nav>
        <Link to={'/cart'} className={style.navLink}>
          Корзина ({count} | {formatPrice(price)})
        </Link>
      </header>
    </div>
  )
}

export default observer(Header)