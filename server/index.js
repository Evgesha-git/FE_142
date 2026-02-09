// Comon JS modules

const express = require('express')
const cors = require('cors')
const axios = require('axios')

const app = express()
app.use(express.json())
app.use(cors({
  exposedHeaders: '*'
}))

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