import { Box, Button, Dialog, DialogContent, DialogTitle, FormControl, IconButton, InputLabel, TextField, Typography } from '@mui/material'
import { observer } from 'mobx-react-lite'
import { FC } from 'react'
import * as React from 'react'
import { useState } from 'react'
import CloseIcon from '@mui/icons-material/Close'
import { cartStore } from '@entities/cartAPI'
import CartItem from '../CartItem/CartItem'

const CartBox: FC = () => {
  const [open, setOpen] = useState<boolean>(false)

  return (
    <>
      <Box>
        <Box>
          {cartStore.items.map(item => <CartItem count={item.count} id={item.id} key={item.id.toString()} />)}
          <Button
            onClick={() => setOpen(true)}
            fullWidth
            color='warning'
            variant='contained'
          >Оформить заказ</Button>
        </Box>
      </Box>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth={'sm'}
        fullWidth
        fullScreen={false}
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
          <Typography>Оформление заказа</Typography>
          <IconButton
            onClick={() => setOpen(false)}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <Box
            component={'form'}
            onSubmit={(e) => e.preventDefault()}
            sx={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '8px'
            }}
          >
            {/* <FormControl>
              <InputLabel>Имя</InputLabel> */}
            <TextField
              size='small'
              label='Имя'
            />
            {/* </FormControl> */}
            <TextField
              size='small'
              label='Фамилия'
            />
            <TextField
              size='small'
              label='Телефон'
            />
            <TextField
              size='small'
              label='Улица'
            />
            <Box sx={{ display: 'flex', gap: '8px', gridColumn: 'span 2' }}>
              <Button
                fullWidth
                size='small'
                type='submit'
                variant='contained'
                color='success'
              >Отправить</Button>
              <Button
                fullWidth
                size='small'
                variant='contained'
                color='inherit'
              >Отмена</Button>
            </Box>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default observer(CartBox)