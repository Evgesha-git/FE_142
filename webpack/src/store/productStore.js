/**
 * @typedef {object} state
 * @property {import("../pages/Catalog-page").ShopData[]} productItems
 */

import axios from "axios"

class ProductStore {
  constructor() {
    /** @type {state} */
    this.state = {
      productItems: []
    }

    this.state = new Proxy(this.state, {
      set: (target, prop, value) => {
        const oldValue = target[prop]
        target[prop] = value

        this.notyfy(prop, oldValue, value)
        return true
      }
    })

    this.subcribes = []
  }

  subscribe(callback) {
    this.subcribes.push(callback)
  }

  notyfy(prop, oldValue, newValue) {
    this.subcribes.forEach(cd => cd(prop, oldValue, newValue))
  }

  async findAll() {
    try {
      const responce = await axios.get('https://fakestoreapi.com/products')

      const data = responce.data
      this.setAll(data)
    } catch (error) {
      console.log(error.message)
    }
  }

  setAll(items) {
    this.state.productItems = items
  }

  get productById() {
    return this.state.productItems.reduce((acc, item) => {
      acc[item.id] = item
      return acc
    }, {})
  }
}

const productStore = new ProductStore()
export default productStore