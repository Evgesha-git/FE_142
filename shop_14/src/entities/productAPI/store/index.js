import { makeAutoObservable } from 'mobx'
import { productService } from '../service'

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

class ProductStore {
  /** @type {Product[]} */
  items = []

  constructor() {
    makeAutoObservable(this)
  }

  async findAll() {
    const responce = await productService.findAll()
    this.setAll(responce.data)
  }

  setAll(items) {
    this.items = items
  }

  async findById(id) {
    const item = this.productById[id]
    if (item) return item

    const responce = await productService.findById(id)
    return responce.data
  }

  /**
   * @returns {{[key: number]: Product}}
   */
  get productById() {
    return this.items.reduce((acc, item) => {
      acc[item.id] = item
      return acc
    }, {})
  }
}

const productStore = new ProductStore()
export { productStore }