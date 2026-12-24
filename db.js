const data = {
  places: [
    { id: '1', name: '七星潭', city: '花蓮' },
    { id: '2', name: '草悟道', city: '台中' }
  ]
}

export async function read(name) {
  return data[name] ?? []
}

export async function write(name, rows) {
  data[name] = rows
}
