import type { Blog1 } from "../hooks"
import { Appbar } from "./Appbar"
import { Avatar } from "./Avatar"

export const FullBlog = ({blog}:{blog: Blog1})=>{
    return(
        <div>
            <Appbar/>
            <div className="flex justify-center">
            <div className="grid grid-cols-12 px-10 w-full pt-52 max-w-screen-2xl">
                <div className="col-span-8">
                    <div className=" w-full text-6xl font-bold">
                        {blog.title}
                    </div>
                    <div className=" pt-2 font-extralight text-slate-500">
                        Posted on {blog.createdAt.split("T")[0]}
                    </div>
                    <div className=" pt-4">
                        {blog.content}
                    </div>
                </div>
                <div className="col-span-4">
                    <div>
                        Author
                    </div>
                    <div className="flex ">
                        <div className="px-2 pt-1">
                            <Avatar name={blog.author.name}/>
                        </div>
                        <div className="text-2xl font-bold">
                            {blog.author.name}
                        </div>
                    </div>
                   

                </div>
            </div>
            </div>
        </div>
    )
}