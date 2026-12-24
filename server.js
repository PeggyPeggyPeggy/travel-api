import express from 'express'
import { logger } from './middleware/logger.js'
import { notFound, errorHandler } from './middleware/error.js'
import placesRouter from './routes/places.js'
import authRouter from './routes/auth.js'

const app = express()
const PORT = 3000

app.use(logger)
app.use(express.json())
app.use(express.static('public'))

app.use((req, res, next) => {
  res.set('X-Course', 'travel-api')
  next()
})

app.get('/api/health', (req, res) => res.json({ ok: true }))
app.use('/api/places', placesRouter)
app.use('/api/auth', authRouter)

app.use(notFound)
app.use(errorHandler)

app.listen(PORT, (err) => {
  if (err) throw err
  console.log(`http://localhost:${PORT}`)
})
