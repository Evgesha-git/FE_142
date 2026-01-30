import { AxiosPromise } from 'axios'
import { axiosInstance } from "../../../shared/utils/axiosInstance"
import { ProductType } from '@shared/types'

class ProductService {
  baseEndpoint: string = ''

  constructor(baseEndpoint: string) {
    this.baseEndpoint = baseEndpoint
  }

  findAll(params?: { [key: string]: unknown }): AxiosPromise<ProductType[]> {
    return axiosInstance.get(this.baseEndpoint, { params })
  }

  findById(id: number, params?: { [key: string]: unknown }): AxiosPromise<ProductType> {
    return axiosInstance.get(`${this.baseEndpoint}/${id}`, { params })
  }
}

const productService = new ProductService('/products')
export { productService }