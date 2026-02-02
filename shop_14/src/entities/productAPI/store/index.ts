import { makeAutoObservable } from 'mobx'
import { productService } from '../service'
import { ProductType } from '@shared/types'


class ProductStore {
  items: ProductType[] = []

  constructor() {
    makeAutoObservable(this)
  }

  async findAll() {
    const responce = await productService.findAll()
    this.setAll(responce.data)
  }

  setAll(items: ProductType[]) {
    this.items = items
  }

  async findById(id: number) {
    const item = this.productById[id]
    if (item) return item

    const responce = await productService.findById(id)
    return responce.data
  }

  get productById() {
    return this.items.reduce((acc: { [key: number]: ProductType }, item) => {
      acc[item.id] = item
      return acc
    }, {})
  }
}

const productStore = new ProductStore()
export { productStore }