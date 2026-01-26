import { useEffect, useState } from "react"
// import { ProductContext } from "../../../entities/productAPI/context"
import style from './shop.module.css'
import ProductFilter from "./components/ProductFilter/ProductFilter"
import ProductCard from "./components/ProductCard/ProductCard"
import { observer } from 'mobx-react-lite'
import { productStore } from "../../../entities/productAPI/store"

const ShopPage = () => {
  const [filterString, setFilterString] = useState('')
  const [filtredItems, setFiltredItems] = useState([])

  // const { products } = useContext(ProductContext)

  const fetchData = async () => {
    try {
      if (!productStore.items.length) {
        await productStore.findAll()
      }
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message)
      }
    }
  }

  useEffect(() => {
    if (!filterString.trim().length) {
      setFiltredItems(productStore.items)
    } else {
      const filtredItems = productStore.items.filter(item => item.title.toLowerCase().includes(filterString.trim().toLowerCase()))
      setFiltredItems(filtredItems)
    }
  }, [filterString, productStore.items])

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div className={style.container}>
      <main className={style.content}>
        <ProductFilter filterString={filterString} setFilterString={setFilterString} />
        <div className={style.products}>
          {filtredItems.map(item => <ProductCard data={item} key={item.id.toString()} />)}
        </div>
      </main>
    </div>
  )
}

export default observer(ShopPage)