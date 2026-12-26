import axios from "axios"
import { useEffect, useState } from "react"
import { BACKEND_URL } from "../config"
export interface Blog{
    title: string,
    content: string,
    id: string,
    author: {
        name: string
    }
}
export interface Blog1{
    title: string,
    content: string,
    id: string,
    author: {
        name: string
    }
    createdAt: string
}

export const useBlog = ({id}:{id:string})=>{
     const [loading , setLoading] = useState(true)
    const [blog, setBlog] = useState<Blog1>()
    useEffect(()=>{
        axios.get(`${BACKEND_URL}/api/v1/blog/${id}`,{
            headers:{
                Authorization: 'Bearer'+" "+localStorage.getItem("token")
            }
        }).then((res)=>{
            setBlog(res.data.blog)
            setLoading(false)
        })
    },[id])
    return {
        loading,
        blog
    }
}

export const useBlogs = ()=>{
   
    const [loading , setLoading] = useState(true)
    const [blogs, setBlogs] = useState<Blog[]>([])
    useEffect(()=>{
        console.log("backend_url"+BACKEND_URL)
        const response = axios.get(`${BACKEND_URL}/api/v1/blog/bulk`,{
            headers:{
                Authorization: 'Bearer'+" "+localStorage.getItem("token")
            }
        }).then((res)=>{
            setBlogs(res.data.blogs)
            setLoading(false)
        }).catch((err)=>{
            console.log("Error during fetching all blogs")
            console.log(err)
        })

        console.log(response)
    },[])
    return {
        loading,
        blogs
    }
}