import { read, write } from '../db.js'
import { httpError } from '../errors.js'

export async function listPlaces(city) {
  const places = await read('places')
  return city ? places.filter((p) => p.city === city) : places
}

export async function getPlace(id) {
  const places = await read('places')
  const place = places.find((p) => p.id === id)
  if (!place) throw httpError(404, '找不到這個景點')
  return place
}

export async function addPlace({ name, city }) {
  if (!name || !city) throw httpError(400, '名稱與城市都要填')
  const places = await read('places')
  const place = {
  id: crypto.randomUUID(),
  name,
  city,
  createdAt: new Date().toISOString()
}
  await write('places', [...places, place])
  return place
}
