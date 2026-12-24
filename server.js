import express from 'express'

const app = express()
const PORT = 3000

app.get('/', (req, res) => {
  res.send('旅行計畫 API 啟動了!!!!!')
})

app.listen(PORT, (err) => {
  if (err) throw err
  console.log(`http://localhost:${PORT}`)
})
