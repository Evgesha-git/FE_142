import { productStore } from '@entities/productAPI'
import { Box, Typography } from '@mui/material'
import { ProductType } from '@shared/types'
import { formatPrice } from '@shared/utils/firmatPrice'
import ButtonBox from '@widgets/ButtonBox'
import { observer } from 'mobx-react-lite'
import { FC } from 'react'
import * as React from 'react'
import { useState, useEffect } from 'react'

type CartItemProps = {
  id: number,
  count: number
}

const CartItem: FC<CartItemProps> = ({ count, id }) => {
  const [product, setProduct] = useState<ProductType>()

  useEffect(() => {
    if (!productStore.items.length) return

    const product = productStore.productById[id]
    if (!product) return

    setProduct(product)
  }, [id, productStore.items])

  if (!product) return null

  return (
    <Box
      sx={{
        display: 'flex',
        gap: '8px',
        boxShadow: '0 0 3px #cdcdcd',
        margin: '8px 0',
        padding: '6px'
      }}
    >
      <Box sx={{ objectFit: 'cover', padding: '6px', width: '80px' }}>
        <img src={product.image} alt={product.title} style={{ width: '100%', height: '100%' }} />
      </Box>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          flexGrow: 1,
          justifyContent: 'space-between',
          padding: '8px 0'
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: '8px'
          }}
        >
          <Typography>{product.title}</Typography>
          <Typography>{count} | {formatPrice(product.price)} ({formatPrice(product.price * count)})</Typography>
        </Box>
        <ButtonBox
          productId={id}
          style={{
            maxWidth: '240px'
          }}
        />
      </Box>
    </Box>
  )
}

export default observer(CartItem)