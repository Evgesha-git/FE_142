import { cartStore } from '@entities/cartAPI'
import { Box, Button, IconButton, SxProps, TextField } from '@mui/material'
import { observer } from 'mobx-react-lite'
import * as React from 'react'
import { FC } from 'react'
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart'
import AddCircleIcon from '@mui/icons-material/AddCircle'
import RemoveCircleIcon from '@mui/icons-material/RemoveCircle'

type ButtonBoxProps = {
  productId: number,
  style?: SxProps
}

const ButtonBox: FC<ButtonBoxProps> = ({ productId, style }) => {

  const hasToCart = () => {
    const cartItem = cartStore.cartItemById[productId]

    if (!cartItem) {
      return (
        <Button
          onClick={() => cartStore.setToCart(productId)}
          startIcon={<AddShoppingCartIcon />}
          variant="outlined"
          color="success"
        >Добавить в корзину</Button>
      )
    } else {
      return (
        <TextField
          value={cartItem.count}
          onChange={(e) => cartStore.setCount(productId, +e.target.value)}
          size="small"
          slotProps={{
            input: {
              startAdornment: (
                <IconButton
                  color="success"
                  onClick={() => cartStore.decrease(productId)}
                >
                  <RemoveCircleIcon />
                </IconButton>
              ),
              endAdornment: (
                <IconButton
                  color="success"
                  onClick={() => cartStore.increase(productId)}
                >
                  <AddCircleIcon />
                </IconButton>
              )
            }
          }}
        />
      )
    }
  }

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', ...style }}>
      {hasToCart()}
    </Box>
  )
}

export default observer(ButtonBox)