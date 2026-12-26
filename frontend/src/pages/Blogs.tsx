import { Appbar } from "../components/Appbar"
import { BlogCard } from "../components/BlogCard"
import { BlogSkeleton } from "../components/BlogSkeleton"
import { useBlogs } from "../hooks"

export const  Blogs= ()=>{
    const {loading, blogs} = useBlogs()
    console.log(blogs)
    if(loading){
            return (
                <div>
                    <Appbar/>
            <div className="flex justify-center py-4">
                <div className="min-w-4xl">
                <BlogSkeleton/>
                <BlogSkeleton/>
                <BlogSkeleton/>
                <BlogSkeleton/>
                <BlogSkeleton/>
                <BlogSkeleton/>
                </div>
            </div>
            </div>)
        }
    return(
        
        <div>
            <Appbar/>
       <div className="flex justify-center py-6">
        <div className=" min-w-4xl">
        {blogs.map(blog=><BlogCard id={blog.id} authorName={blog.author.name || "Anonymous"} 
        title = {blog.title} 
        content = {blog.content}
        publishedDate={'24-12-2026'}/>)}
        {}
       
        </div>
        </div>
        </div>
        
    )
}