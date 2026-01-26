// import { CartContextProvider } from "../../entities/cartAPI/context"
// import { ProductContextProvider } from "../../entities/productAPI"
import Header from "../header"
import Router from "../router"

const Layout = () => {
  return (
    <>
      {/* <CartContextProvider> */}
        <Header />
        {/* <ProductContextProvider> */}
          <div
            style={{
              height: 'calc(100vh - 60px)',
              overflow: 'hidden',
              display: 'flex',
              justifyContent: 'center'
            }}
          >
            <Router />
          </div>
        {/* </ProductContextProvider> */}
      {/* </CartContextProvider> */}
    </>
  )
}

export default Layout