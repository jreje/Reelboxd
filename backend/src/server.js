import cors from 'cors'
import express from 'express'
import moviesRouter from './routes/movies.js'
import usersRouter from './routes/users.js'
import reviewsRouter from './routes/reviews.js'
import recommendationsRouter from './routes/recommendations.js'
import feedRouter from './routes/feed.js'
import auth from './middleware/auth.js'

const app = express()
const port = Number(process.env.PORT ?? 3000)

const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())

app.use(cors({ origin: allowedOrigins }))
app.use(express.json())

app.get('/health', (_request, response) => {
  response.json({ status: 'ok' })
})

app.use('/api/movies', moviesRouter)
app.use('/api/feed', feedRouter)
app.use('/api/users', usersRouter)
app.use('/api/reviews', auth, reviewsRouter)
app.use('/api/recommendations', auth, recommendationsRouter)

// 404 for all other requests.
app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' })
})

const server = app.listen(port, (error) => {
  if (error) throw error

  console.log(`Reelboxd backend listening on port ${server.address().port}.`)
})
