export function notFound(req, res) {
  res.status(404).json({ error: '沒有這個 API' })
}

export function errorHandler(err, req, res, next) {
  const status = err.status ?? 500
  if (status >= 500) {
    console.error(err)
    return res.status(status).json({ error: '伺服器發生錯誤' })
  }
  res.status(status).json({ error: err.message })
}
