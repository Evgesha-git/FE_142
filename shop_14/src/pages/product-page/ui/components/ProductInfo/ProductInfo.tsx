import { Box, Rating, Typography } from "@mui/material"
// import ButtonBox from "../ButtonBox/ButtonBox"
import { formatPrice } from "../../../../../shared/utils/firmatPrice"
import ButtonBox from "@widgets/ButtonBox"
import { FC } from 'react'
import { ProductType } from '@shared/types'
import * as React from 'react'

type ProductInfoProps = {
  data: ProductType
}

const ProductInfo: FC<ProductInfoProps> = ({ data }) => {

  return (
    <Box
      sx={{
        padding: '6px',
        boxShadow: '-1px 0 3px #cdcdcd'
      }}
    >
      <Box>
        <Typography component={'span'} fontSize={'13px'} color="#cdcdcd" fontStyle={'italic'}>{data.category}</Typography>
        <Typography variant="h5">{data.title}</Typography>
      </Box>
      <Typography variant="body2" margin={'16px 0'}>{data.description}</Typography>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          margin: '16px 0'
        }}
      >
        <Rating defaultValue={data.rating.rate} readOnly precision={.1} />
        <Typography component={'span'} fontSize={'13px'} color="#cdcdcd" fontStyle={'italic'}>{data.rating.count} - количество отметок</Typography>
      </Box>
      <Typography variant="h6" textAlign={'center'} fontStyle={'italic'}>{formatPrice(data.price)}</Typography>
      <ButtonBox productId={data.id} />
    </Box>
  )
}

export default ProductInfo