export const formatPrice = (price) => {
  return price.toLocaleString('ru-RU', {
    style: 'currency',
    currency: 'USD'
  })
}