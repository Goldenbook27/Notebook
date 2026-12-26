import { Link } from "react-router-dom";
import { Avatar } from "./Avatar";

interface BlogCardType{
    id: string
    authorName: string;
    title: string;
    content: string;
    publishedDate: string
}
export const BlogCard = ({id,authorName,title,content,publishedDate}:BlogCardType)=>{
    return(
        <>
        <Link to={`/blog/${id}`}>
        <div className="border-b-2 border-slate-200 pb-4 w-full py-2 cursor-pointer">
        <div className="flex">
            <div><Avatar name={authorName} size={10}/></div>
            <div className="font-extralight text-sm pl-2 flex justify-center flex-col">
                {authorName}
            </div>
            <div className="px-2 ">.</div>
            <div className="flex justify-center flex-col pl-2 font-thin text-slate-400">{publishedDate}</div>
        </div>
        <div className="text-xl font-semibold pt-2">
            {title}
        </div>
        <div className="text-md font-thin">
            {content.slice(0,100)+ '...'}
        </div>
        
        <div className=" text-sm font-thin text-slate-400 pt-4">
            {`${Math.ceil(content.length / 100)} minutes(s) read`}
        </div>
        
        
        </div>
        </Link>
        </>
    )
}