import { Hono } from 'hono'
import { db } from './prisma/db'

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

app.post('/api/v1/signup', (c)=>{
  return c.text('Sign Up!')
})

app.post('/api/v1/signin', (c)=>{
  return c.text('Sign In')
})

app.post('/api/v1/blog', (c)=>{
  return c.text('Create blog')
})

app.put('/api/v1/blog', (c)=>{
  return c.text('Update blog')
})

app.get('/api/v1/blog/:id',(c)=>{
  const id = c.req.param('id')
  console.log(id)
  return c.text('Get blog route')
})

app.get('/api/v1/blog/bulk',(c)=>{
  return c.text('Get all blogs')
})

export default app
