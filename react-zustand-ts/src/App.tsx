import { observer } from 'mobx-react-lite'
import './App.css'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import { useEffect, useState, type ChangeEvent } from 'react'
import store from './store/mobXStore'
import axios from 'axios'
// import { useFormik } from 'formik'
// import * as Yup from 'yup'

// const validationSchema = Yup.object().shape({
//   file: Yup.
// })

function App() {
  const [key, setKey] = useState<string>('')
  const [file, setFile] = useState<File>()
  const [isLoading, setIsLoading] = useState<boolean>(false)

  // const formk = useFormik({
  //   initialValues: {

  //   },
  //   validationSchema,
  //   onSubmit: () => {

  //   }
  // })

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      if (!e.target.files.length) return
      setFile(e.target.files[0])
    }
  }

  const handleSend = async () => {
    setIsLoading(true)
    try {
      if (!file) return
      const formData = new FormData()
      formData.append('file', file)
      console.log(formData)


      await axios.post('http://localhost:3000/upload', formData)
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message)
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleDownload = async () => {
    try {
      const responce = await axios.get('http://localhost:3000/file_download', { responseType: 'blob' })

      let fileName = responce.data.originalName
      const disposition = responce.headers['content-disposition']
      if (disposition) {
        const match = disposition.match(/filename\*?=(?:UTF-8''|")?([^";]+)/i)
        if (match) fileName = match[1]
      }

      const blob = new Blob([responce.data])

      const link = document.createElement("a")
      link.href = URL.createObjectURL(blob)
      console.log(link)
      link.download = fileName
      link.click()

      URL.revokeObjectURL(link.href)
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message)
      }
    }
  }

  enum TestEnum {
    a,
    b,
    c
  }

  // type a = {
  //   a: number,
  //   b: string
  // }

  // type Reducer = Record<string, a>

  // enum Map {
  //   a = 'a',
  //   b = 'b',
  //   c = 'c'
  // }

  // const testEnum = {
  //   0: 'a',
  //   1: 'b',
  //   2: 'c'
  // }

  useEffect(() => {
    if (!key.trim().length) return
    if (!isNaN(+key)) {
      console.log(TestEnum[+key])
    }
  }, [key])

  return (
    <>
      <input type='text' value={key} onChange={(e) => setKey(e.target.value)} />
      <button onClick={() => store.getProductsOnliner()}>Получать данные</button>
      <input type='file' onChange={handleChange} accept='.xlsx, .xls' />
      <button onClick={handleSend} disabled={isLoading}>Отправить</button>
      <button onClick={handleDownload}>Получить файл</button>
      {/* <form>
        <input name='name' />
        <input name='file' type='file' />
        <button type='submit'>a</button>
      </form> */}
      <TodoInput />
      <TodoList />
      {store.products.map(item => (
        <div>
          <p>{item.name}</p>
          {item.prices &&
            <div>
              <div>
                <p>{item.prices.price_min.amount}</p>
                <p>{item.prices.price_min.currency}</p>
              </div>
              <div>
                <p>{item.prices.price_max.amount}</p>
                <p>{item.prices.price_max.currency}</p>
              </div>
            </div>
          }
        </div>
      ))}
    </ >
  )
}

export default observer(App)
