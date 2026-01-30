import { autorun, makeAutoObservable, reaction, runInAction } from "mobx"

export type CartItemType = {
  id: number
  count: number
}

class CartStore {
  items: CartItemType[] = []

  constructor() {
    makeAutoObservable(this)

    reaction(
      () => JSON.stringify(this.items),
      () => this.setLocalStorage()
    )

    const disposer = autorun(() => {
      const data = localStorage.getItem('cart')
      if (!data) return
      if (!JSON.parse(data)) return
      this.setAll(JSON.parse(data))
    })
    disposer()
  }

  setToCart(id: number) {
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

  increase(id: number) {
    const item = this.cartItemById[id]

    if (!item) return

    const count = item.count + 1

    runInAction(() => {
      Reflect.set(item, 'count', count)
    })
  }

  decrease(id: number) {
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
    }).filter(item => !!item)
  }

  setCount(id: number, value: number) {
    const item = this.cartItemById[id]

    if (!item) return
    if (+value <= 0) return

    runInAction(() => {
      Reflect.set(item, 'count', +value)
    })
  }

  setLocalStorage() {
    localStorage.setItem('cart', JSON.stringify(this.items))
  }

  setAll(items: CartItemType[]) {
    this.items = items
  }

  get cartItemById() {
    return this.items.reduce((acc: { [key: number]: CartItemType }, item) => {
      acc[item.id] = item
      return acc
    }, {})
  }
}

const cartStore = new CartStore()
export { cartStore }