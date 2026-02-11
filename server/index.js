// Comon JS modules

const express = require('express')
const cors = require('cors')
const axios = require('axios')
const multer = require('multer')
const path = require('path')

const app = express()
app.use(express.json())
app.use(cors({
  exposedHeaders: '*'
}))

const storage = multer.diskStorage({
  destination: './files/',
  filename: (req, file, cd) => {
    console.log(file)
    // const token = req.headers.authorization
    const filename = file.fieldname + '_' + Date.now() + path.extname(file.originalname)
    cd(null, filename)
    /**
     * Условно в бд происходит связывание файла с пользователем
     * [
     *  {
     *    id: number | string (crypto.randomUUID),
     *    userId: number | string (crypto.randomUUID),
     *    filename: string
     *  }
     * ]
     */
  }
})

/**
    * пример структуры для фильма
    * [
    *  {
    *    id: number | string (crypto.randomUUID),
    *    filename: string,
    *    title: string,
    *    description: string,
    *    date: string,
    *    
    *  }
    * ]
    */

const upload = multer({ storage: storage })

app.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).send('Файл не найден')
  }
  res.send(`Файл зашружен: ${req.file.path}`)
})

app.get('/file_download', (req, res) => {
  const filePath = path.join(__dirname, 'files', 'file_1770830916581.xlsx')
  res.download(filePath, 'file_1770830916581.xlsx')
})

app.get('/file_download/:fileId', (req, res) => {
  const fileId = req.params.fileId
  console.log(fileId)

  /**
   * найти файл по его ig в таблице и вернуть клиенту
   */

  const filePath = path.join(__dirname, 'files', 'file_1770830916581.xlsx')
  res.download(filePath, 'file_1770830916581.xlsx')
})

app.get('/users_files', (req, res) => {
  const token = req.headers.authorization
  /**
   * найти пользователя по токену
   * отсортировать массив файлов но id пользователя
   * и вернуть клиенту
   */
})

app.get('/api/onliner/dram', async (req, resp) => {
  const params = Object.fromEntries(
    Object.entries(req.query).filter(([_, value]) => value !== null && value !== undefined)
  )

  try {
    const responce = await axios.get('https://catalog.onliner.by/sdapi/catalog.api/search/dram', { params })

    if (!responce.data) {
      resp.statusCode(404).send('Получен пустой ответ')
    }

    resp.send(JSON.stringify(responce.data))
  } catch (error) {
    resp.sendStatus(500).send(error.message)
  }
})

app.listen(3000, function () {
  console.log('Сервер запущен')
})

/**
 * Примерный план проекта
 * Тема:
 * Используемые технологии:
 * Структура, примерная:
 * Архитектура приложения*
 * и, если найдете, прикрипить макет примерного дизайна
 */