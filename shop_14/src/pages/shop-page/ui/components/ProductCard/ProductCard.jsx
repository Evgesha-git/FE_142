import { useContext } from 'react'
import style from './ProductCard.module.css'
import { CartContext } from '../../../../../entities/cartAPI/context'


/**
 * @typedef {object} Product
 * @property {number} id
 * @property {string} title
 * @property {number} price
 * @property {string} description
 * @property {string} category
 * @property {string} image
 * @property {{
 *  rate: number
 *  count: number
 * }} rating
 */

/**
 * 
 * @param {{
 *  data: Product
 * }} param0 
 * @returns 
 */
const ProductCard = ({ data }) => {
  const { setToCart } = useContext(CartContext)

  return (
    <div className={style.card}>
      <h3 className={style.cardTitle}>{data.title}</h3>
      <div className={style.cardImage}>
        <img src={data.image} alt={data.title} />
      </div>
      <div className={style.cardFooter}>
        <p className={style.cardCategory}>{data.category}</p>
        <p className={style.cardPrice}>{data.price}</p>
      </div>
      <button onClick={() => setToCart(data.id)}>Добавить в корзину</button>
    </div>
  )
}

export default ProductCard