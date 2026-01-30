/**
 * @typedef {object} Product
 * @property {number} id
 * @property {string} title
 * @property {number} price
 * @property {string} description
 * @property {string} category
 * @property {string} image
 * @property {{
 *  rate: number
 *  count: number
 * }} rating
 */

type Rating = {
  rate: number
  count: number
}

export type ProductType = {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
  rating: Rating
}