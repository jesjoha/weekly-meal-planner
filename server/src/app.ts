
import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { logger } from 'hono/logger'

const app = new Hono()
app.use('*', logger())
app.use('*', cors())

const api = app.basePath('/api')


app.get('/', (c) => {
  return c.text('Hello Hono!')
})


api.get('/hello', (c) => {
  return c.json({ message: 'Hello from the API!' })
})


export default app
