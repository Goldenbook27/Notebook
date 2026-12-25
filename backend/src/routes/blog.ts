import { Hono } from "hono"
import { db } from '../prisma/db'
import { decode, sign, verify } from 'hono/jwt'
import { title } from "node:process"
import { createPostInput, updatePostInput } from "@goldenbook27/notebook"

export const blogRouter = new Hono<{
	Bindings: Env,
    Variables: {
        userId: string
    }
}>() 

blogRouter.use('/*',async(c,next)=>{
    try {
         const header = c.req.header('Authorization')
  if(!header){
    return c.json("Sign In Required")
  }
  const token = header.split(" ")[1]
  const decode = await verify(token, c.env.JWT_SECRET, 'HS256')
  
  if(decode.id){
    //@ts-ignore
    c.set("userId",decode.id)
     await next()
     
  }else{
    return c.json({error: "Unauthorized"})
  }
    } catch (error) {
        c.status(403)
        return c.json("Error while sign in")
    }
 
})

blogRouter.post('/', async(c)=>{
  const body = await c.req.json<{title: string; content: string; authorId: string}>()
   const {success} = createPostInput.safeParse(body)
    if(!success){
      c.status(411)
      return c.json('Inputs not correct')
    }
  const userId = c.get("userId")
  try {
    const blog = await db.orm.public.Blog.create({
        title: body.title,
        content: body.content,
        authorId: userId
        
    })
    return c.json({
        id: blog.id
    })
  } catch (error) {
      c.status(403);
		return c.json({ error: "error while creating blog" });
  }})

blogRouter.put('/', async(c)=>{
   const body = await c.req.json<{title: string; content: string; id: string}>()
    const {success} = updatePostInput.safeParse(body)
  if(!success){
    c.status(411)
    return c.json('Inputs not correct')
  }
  try {
   const blog = await db.orm.public.Blog
      .where({ id: body.id })
      .update({
        title: body.title,
        content: body.content,
      });
      if(!blog){
        return c.json("Blog not found")
      }
    return c.json({
        id: blog.id
    })
  } catch (error) {
      c.status(403);
		return c.json({ error: "error while updating blog" });
  }

  
})

blogRouter.get('/bulk',async(c)=>{
  try {
    const blogs = await db.orm.public.Blog
  .select("id", "title", "content")
  .include("author", (author) => author.select("name"))
  .all();
    
    return c.json({
        blogs
    })
  } catch (error) {
     c.status(403)
     return c.json({error:"Error while getting all blogs"})
  }
})

blogRouter.get('/:id',async(c)=>{
  const id = c.req.param('id')
  try {
    const blog = await db.orm.public.Blog.where({id:id}).select("id", "title", "content","createdAt","published","updatedAt")
  .include("author", (author) => author.select("name")).first()

    return c.json({blog})
  } catch (error) {
    c.status(403)
    return c.json({
        error: "Error while fetching blog post"
    })
  }
})

