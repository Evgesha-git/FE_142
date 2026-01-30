// import { useContext } from 'react'
// import { observer } from 'mobx-react-lite'
import style from './ProductCard.module.css'
// import { cartStore } from '../../../../../entities/cartAPI'
// import ProductCounter from '../ProductCounter/ProductCounter'
import { formatPrice } from '../../../../../shared/utils/firmatPrice'
import { useNavigate } from 'react-router'
import { Box } from '@mui/material'
import ButtonBox from '@widgets/ButtonBox'
// import { CartContext } from '../../../../../entities/cartAPI/context'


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
  // const { setToCart } = useContext(CartContext)
  const navigate = useNavigate()

  return (
    <div className={style.card}>
      <Box onClick={() => navigate(`/catalog/${data.id}`)} sx={{ flexGrow: 1 }}>
        <h3 className={style.cardTitle}>{data.title}</h3>
        <div className={style.cardImage}>
          <img src={data.image} alt={data.title} />
        </div>
        <div className={style.cardFooter}>
          <p className={style.cardCategory}>{data.category}</p>
          <p className={style.cardPrice}>{formatPrice(data.price)}</p>
        </div>
      </Box>
      {/* <ProductCounter productId={data.id} /> */}
      <ButtonBox productId={data.id} />
    </div>
  )
}

export default ProductCard