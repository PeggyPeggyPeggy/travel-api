import { mkdir, readFile, writeFile } from 'node:fs/promises'

export async function read(name) {
  try {
    return JSON.parse(await readFile(`data/${name}.json`, 'utf8'))
  } catch (err) {
    if (err.code === 'ENOENT') return []
    throw err
  }
}

export async function write(name, rows) {
  await mkdir('data', { recursive: true })
  const text = JSON.stringify(rows, null, 2)
  await writeFile(`data/${name}.json`, text)
}
