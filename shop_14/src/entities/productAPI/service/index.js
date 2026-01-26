import { axiosInstance } from "../../../shared/utils/axiosInstance"

class ProductService {

  constructor(baseEndpoint) {
    this.baseEndpoint = baseEndpoint
  }

  findAll(params) {
    return axiosInstance.get(this.baseEndpoint, { params })
  }
}

const productService = new ProductService('/products')
export { productService }