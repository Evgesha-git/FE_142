import style from './ProductFilter.module.css'
import SearchIcon from '../../../../../shared/assets/search.svg?react'

/**
 * @typedef {object} ProductFilterProps
 * @property {string} filterString
 * @property {(a: string) => void} setFilterString
 */

/**
 * 
 * @param {ProductFilterProps} props 
 * @returns 
 */
const ProductFilter = ({ filterString, setFilterString }) => {


  return (
    <div className={style.filterContainer}>
      <div className={style.inputContainer}>
        <input
          className={style.filterInput}
          value={filterString}
          onChange={(e) => setFilterString(e.target.value)}
          placeholder='Название товара'
        />
        <SearchIcon className={style.searchIcon} />
      </div>
    </div>
  )
}

export default ProductFilter