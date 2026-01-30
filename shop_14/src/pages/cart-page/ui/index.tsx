import { cartStore } from '@entities/cartAPI'
import { Box, Typography } from '@mui/material'
import { observer } from 'mobx-react-lite'
import * as React from 'react'
import { FC } from 'react'
import CartBox from './components/CartBox/CartBox'

const CartPage: FC = () => {
  return (
    <Box sx={{ height: '100%', overflow: 'auto', width: '100%' }}>
      <Box
        sx={{
          maxWidth: '1260px',
          margin: '0 auto',
          height: '100%',
          width: '100%'
        }}
      >
        <Typography variant='h4'>Корзина</Typography>
        {!cartStore.items.length && (
          <Box
            sx={{
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Typography variant='h3'>Корзина пуста</Typography>
          </Box>
        )}
        {!!cartStore.items.length && <CartBox />}
      </Box>
    </Box>
  )
}

export default observer(CartPage)