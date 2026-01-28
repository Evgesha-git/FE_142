import { observer } from "mobx-react-lite"
import { Box, CircularProgress } from '@mui/material'
import { useParams } from "react-router"
import { useEffect, useState } from "react"
import { productStore } from "../../../entities/productAPI/store"
import ImageBox from "./components/ImageBox/ImageBox"
import ProductInfo from "./components/ProductInfo/ProductInfo"

const ProductPage = () => {
  const [product, setProduct] = useState()
  const [isLoading, setIsLoading] = useState(true)

  const { productId } = useParams()

  const getData = async (id) => {
    try {
      const data = await productStore.findById(id)
      setProduct(data)
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message)
      }
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (productId) {
      getData(productId)
    }
  }, [productId])

  return (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        overflow: 'auto'
      }}
    >
      <Box
        sx={{
          maxWidth: '1260px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100%'
        }}>
        {isLoading && <CircularProgress />}
        {!isLoading && !!product &&
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: '1fr 2fr',
              height: '100%'
            }}
          >
            <ImageBox url={product.image} alt={product.title} />
            <ProductInfo data={product} />
          </Box>
        }
      </Box>
    </Box>
  )
}

export default observer(ProductPage)