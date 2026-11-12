
import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { logger } from 'hono/logger'

import * as userController from './controllers/userController.js'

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

api.get('/users', async (c) => {
  return await userController.getAllUsers(c);
});

export default app
