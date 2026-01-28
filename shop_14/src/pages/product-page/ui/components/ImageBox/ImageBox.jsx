import { Box } from "@mui/material"


/**
 * 
 * @param {{url: string, alt: string}} param0 
 * @returns 
 */
const ImageBox = ({ url, alt }) => {

  return (
    <Box sx={{ objectFit: 'cover', padding: '6px' }}>
      <img src={url} alt={alt} style={{ width: '100%', height: '100%' }} />
    </Box>
  )
}

export default ImageBox