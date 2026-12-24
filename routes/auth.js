import { Router } from 'express'
import * as auth from '../services/auth.js'

const router = Router()

router.post('/register', async (req, res) => {
  res.status(201).json(await auth.register(req.body ?? {}))
})

export default router
