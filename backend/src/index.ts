import { Hono } from 'hono'
import { db } from './prisma/db'
import { decode, sign, verify } from 'hono/jwt'
import { userRouter } from './routes/user';
import { blogRouter } from './routes/blog';

const app = new Hono<{
	Bindings: Env
}>();


app.route('/api/v1/user/',userRouter)
app.route('/api/v1/blog/',blogRouter)





export default app
