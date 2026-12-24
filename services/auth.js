import bcrypt from 'bcryptjs'
import { read, write } from '../db.js'
import { httpError } from '../errors.js'

export async function register({ email, password }) {
  if (!String(email).includes('@')) throw httpError(400, 'email 格式不對')
  if (String(password ?? '').length < 8) throw httpError(400, '密碼至少 8 個字')

  const users = await read('users')
  if (users.some((u) => u.email === email)) throw httpError(409, '這個 email 已註冊')

  const passwordHash = await bcrypt.hash(String(password), 10)
  const user = { id: crypto.randomUUID(), email, passwordHash }
  await write('users', [...users, user])
  return { id: user.id, email }
}
