//讓伺服器提供網頁與第一個 API
import express from 'express' //從express這個套件載入進來所以才可以用

const app = express()
const PORT = 3000
 
app.use(express.static('public'))

app.get('/api/health', (req, res) => {
  res.json({ ok: true, time: new Date().toString() })
})

//景點清單，可以用城市篩選
app.get('/api/about', (req, res) => {
  res.json({ name: '乖乖', city: '台中' })
})

app.use(express.json()) //把請求內容的 JSON 文字轉成 req.body

const places = [
  { id: '1', name: '七星潭', city: '花蓮' },
  { id: '2', name: '草悟道', city: '台中' }
]

app.get('/api/places', (req, res) => {
  const { city } = req.query //把city這個變數從query裡面取出來
  const result = city ? places.filter((p) => p.city === city) : places
  res.json(result)
})

app.get('/api/places/count', (req, res) => {
  res.json({ count: places.length })
})

//用編號找一個景點
app.get('/api/places/:id', (req, res) => { // :id是動態路由，會把id的值放在req.params裡面(req.params.id)
  const place = places.find((p) => p.id === req.params.id)
  if (!place) {
    return res.status(404).json({ error: '找不到這個景點' })
  }
  res.json(place)
})


//新增一個景點
app.post('/api/places', (req, res) => {
  const { name, city } = req.body ?? {}
  if (!name || !city) {
    return res.status(400).json({ error: '名稱與城市都要填' })
  }
  const place = { id: crypto.randomUUID(), name, city }
  places.push(place)
  res.status(201).json(place)
})



app.listen(PORT, (err) => {
  if (err) throw err
  console.log(`http://localhost:${PORT}`)
})
