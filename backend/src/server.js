import express from 'express'

const app = express()
const port = Number(process.env.PORT ?? 3000)

app.get('/health', (_request, response) => {
  response.json({ status: 'ok' })
})

const server = app.listen(port, (error) => {
  if (error) throw error

  console.log(`Reelboxd backend listening on port ${server.address().port}`)
})
