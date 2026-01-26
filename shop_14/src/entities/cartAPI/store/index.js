import { makeAutoObservable, runInAction } from "mobx"

/**
 * @typedef {object} CartItem
 * @property {number} id
 * @property {number} count
 */

class CartStore {
  /** @type {CartItem[]} */
  items = []

  constructor() {
    makeAutoObservable(this)
  }

  setToCart(id) {
    const item = this.cartItemById[id]

    if (item) return

    const cartItem = {
      id,
      count: 1
    }

    runInAction(() => {
      this.items = [...this.items, cartItem]
    })
  }

  increase(id) {
    const item = this.cartItemById[id]

    if (!item) return

    const count = item.count + 1

    runInAction(() => {
      Reflect.set(item, 'count', count)
    })
  }

  decrease(id) {
    this.items = this.items.map(item => {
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
  }

  setCount(id, value) {
    const item = this.cartItemById[id]

    if (!item) return
    if (+value <= 0) return

    runInAction(() => {
      Reflect.set(item, 'count', +value)
    })
  }

  get cartItemById() {
    return this.items.reduce((acc, item) => {
      acc[item.id] = item
      return acc
    }, {})
  }
}

const cartStore = new CartStore()
export { cartStore }