import { lazy, Suspense } from "react"
import { Route, Routes } from "react-router"

const HomePage = lazy(() => import('../../pages/home-page'))
const ShopPage = lazy(() => import('../../pages/shop-page'))

const Router = () => {
  return (
    <Routes>
      <Route index element={<Suspense><HomePage /></Suspense>} />
      <Route path="catalog" element={<Suspense><ShopPage /></Suspense>} />
    </Routes>
  )
}

export default Router