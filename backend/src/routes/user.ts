import { Hono } from "hono"
import { db } from '../prisma/db'
import { decode, sign, verify } from 'hono/jwt'
import { signinInput, signupInput } from "@goldenbook27/notebook"

export const userRouter = new Hono<{
	Bindings: Env
}>() 

userRouter.post('/signup', async(c)=>{
  const body = await c.req.json<{ email: string; password: string, name: string }>()
  const {success} = signupInput.safeParse(body)
  if(!success){
    c.status(411)
    return c.json('Inputs not correct')
  }
  try {
    const user = await db.orm.public.User.create({
      email: body.email,
      password: body.password,
      name: body.name
    })

    const token = await sign({id: user.id},c.env.JWT_SECRET)

    return c.json({
      jwt: token
    })
  } catch (error) {
    c.status(403);
		return c.json({ error: "error while signing up" });
  }
  
})

userRouter.post('/signin', async(c)=>{
  try {
  const body = await c.req.json<{ email: string; password: string }>()
   const {success} = signinInput.safeParse(body)
  if(!success){
    c.status(411)
    return c.json('Inputs not correct')
  }

  const user = await db.orm.public.User.where({email:body.email, password:body.password}).first()

  if(!user){
    return c.json({
      error:"Incorrect credentials"
    })
  }

  const jwt = await sign({id: user.id},c.env.JWT_SECRET)
  return c.json({
    jwt
  })
} catch (error) {
  c.status(403);
		return c.json({ error: "error while signing in" });
}
  
})