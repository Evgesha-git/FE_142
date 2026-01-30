import { lazy, Suspense } from "react"
import { Route, Routes } from "react-router"

const HomePage = lazy(() => import('@pages/home-page'))
const ShopPage = lazy(() => import('@pages/shop-page'))
const ProductPage = lazy(() => import('@pages/product-page'))
const CartPage = lazy(() => import('@pages/cart-page'))

const Router = () => {
  return (
    <Routes>
      <Route index element={<Suspense><HomePage /></Suspense>} />
      <Route path="catalog" element={<Suspense><ShopPage /></Suspense>} />
      <Route path="catalog/:productId" element={<Suspense><ProductPage /></Suspense>} />
      <Route path="cart" element={<Suspense><CartPage /></Suspense>} />
    </Routes>
  )
}

export default Router