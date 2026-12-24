import { Router } from 'express'
import * as places from '../services/places.js'

const router = Router()

router.get('/', async (req, res) => {
  res.json(await places.listPlaces(req.query.city))
})
router.get('/:id', async (req, res) => {
  res.json(await places.getPlace(req.params.id))
})
router.post('/', async (req, res) => {
  res.status(201).json(await places.addPlace(req.body ?? {}))
})

export default router
