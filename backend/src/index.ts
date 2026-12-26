import { Hono } from 'hono'
import { db } from './prisma/db'
import { decode, sign, verify } from 'hono/jwt'
import { userRouter } from './routes/user';
import { blogRouter } from './routes/blog';
import { cors } from 'hono/cors';

const app = new Hono<{
	Bindings: Env
}>();

app.use(
  "*",
  cors({
    origin: ["http://localhost:5173","https://notebookfrontend-eta.vercel.app"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowHeaders: ["Content-Type", "Authorization"],
    credentials: true
  })
);

app.route('/api/v1/user/',userRouter)
app.route('/api/v1/blog/',blogRouter)





export default app
