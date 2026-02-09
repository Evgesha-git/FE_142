import axios from 'axios'
import { makeAutoObservable } from 'mobx'

type Prices = {
  price_min: {
    amount: string,
    currency: string,
    converted: {
      BYN: {
        amount: string,
        currency: string
      }
    }
  },
  price_max: {
    amount: string,
    currency: string,
    converted: {
      BYN: {
        amount: string,
        currency: string
      }
    }
  }
}

type Product = {
  id: number,
  key: string,
  parent_key: null,
  schema: {
    id: number,
    key: string,
    name: string
  },
  manufacturer: {
    id: number,
    key: string,
    name: string
  },
  name: string,
  full_name: string,
  name_prefix: string,
  extended_name: string,
  status: string,
  images: {
    header: string
  },
  description: string,
  description_list: string[],
  micro_description: string,
  micro_description_list: string[],
  html_url: string,
  reviews: {
    rating: number,
    count: number,
    html_url: string,
    create_url: string,
    url: string
  },
  review_url: null,
  color_code: null,
  prices: null | Prices,
  max_installment_terms: null,
  max_cobrand_cashback: null,
  sale: {
    is_on_sale: boolean,
    discount: number,
    min_prices_median: {
      amount: string,
      currency: string
    },
    subscribed: boolean,
    can_be_subscribed: boolean
  },
  second: {
    offers_count: number,
    min_price: {
      amount: string,
      currency: string
    },
    max_price: {
      amount: string,
      currency: string
    },
    html_url: string
  },
  forum: {
    topic_id: number,
    topic_url: string,
    post_url: string,
    replies_count: number
  },
  url: string,
  advertise: null,
  stickers: [],
  prime_info: {
    available: boolean
  },
  in_bookmarks: boolean,
  credits: [],
  by_parts_info: null
}

type ProductResponce = {
  products: Product[],
  total_ungrouped: number,
  meta: {
    html_url: string
  },
  total: number,
  page: {
    limit: number,
    items: number,
    current: number,
    last: number
  }
}

class Store {
  state: number = 0

  products: Product[] = []

  page = 0
  size = 30

  constructor() {
    makeAutoObservable(this)
  }

  increment() {
    this.state += 1
  }

  decrement() {
    this.state -= 1
  }

  async getProductsOnliner() {
    const filter = {
      limit: this.size,
      page: this.page ? this.page : null
    }

    const params = Object.fromEntries(
      Object.entries(filter).filter(([_, value]) => value !== null && value !== undefined)
    )

    const responce = await axios.get<ProductResponce>('http://localhost:3000/api/onliner/dram', { params })

    this.pushToProducts(responce.data.products)

    // if (this.page < responce.data.page.last) {
    //   this.setPage(responce.data.page.current + 1)
    //   this.getProductsOnliner()
    // } else {
    //   return
    // }
  }

  pushToProducts(items: Product[]) {
    this.products = [...this.products, ...items]
  }

  setPage(page: number) {
    this.page = page
  }
}

const store = new Store()
export default store