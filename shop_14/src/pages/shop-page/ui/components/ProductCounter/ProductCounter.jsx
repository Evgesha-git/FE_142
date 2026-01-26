import { observer } from "mobx-react-lite"
import { cartStore } from "../../../../../entities/cartAPI"
import style from './ProductCounter.module.css'

/**
 * 
 * @param {{productId: number}} param0 
 */
const ProductCounter = ({ productId }) => {

  const hasToCart = () => {
    const cartItem = cartStore.cartItemById[productId]

    if (!cartItem) {
      return (
        <button
          className={style.addButton}
          onClick={() => cartStore.setToCart(productId)}
        >Добавить в корзину</button>
      )
    } else {
      return (
        <>
          <button
            className={style.countButton}
            onClick={() => cartStore.decrease(productId)}
          >-</button>
          <input
            className={style.counter}
            value={cartItem.count}
            onChange={(e) => cartStore.setCount(productId, e.target.value)}

          />
          <button
            className={style.countButton}
            onClick={() => cartStore.increase(productId)}
          >+</button>
        </>
      )
    }
  }

  return (
    <div className={style.buttons}>
      {hasToCart()}
    </div>
  )
}

export default observer(ProductCounter)