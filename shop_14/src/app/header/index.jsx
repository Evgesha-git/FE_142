import { Link } from 'react-router'
import style from './header.module.css'
import { useContext } from 'react'
import { CartContext } from '../../entities/cartAPI/context'

const Header = () => {
  const { cart } = useContext(CartContext)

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
          Корзина ({cart.length})
        </Link>
      </header>
    </div>
  )
}

export default Header