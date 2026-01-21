import { useContext, useEffect, useState } from "react"
import { ProductContext } from "../../../entities/productAPI/context"
import style from './shop.module.css'
import ProductFilter from "./components/ProductFilter/ProductFilter"
import ProductCard from "./components/ProductCard/ProductCard"

const ShopPage = () => {
  const [filterString, setFilterString] = useState('')
  const [filtredItems, setFiltredItems] = useState([])

  const { products } = useContext(ProductContext)

  useEffect(() => {
    if (!filterString.trim().length) {
      setFiltredItems(products)
    } else {
      const filtredItems = products.filter(item => item.title.toLowerCase().includes(filterString.trim().toLowerCase()))
      setFiltredItems(filtredItems)
    }
  }, [filterString, products])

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

export default ShopPage