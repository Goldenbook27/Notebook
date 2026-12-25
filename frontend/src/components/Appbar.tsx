import axios from "axios"
import { Avatar } from "./Avatar"
import { Link } from "react-router-dom"

interface AppbarProps {
  button_text?: string;
  onclickPublish?: () => void;
}

export const Appbar = ({button_text='Write',onclickPublish}:AppbarProps)=>{
    return(
        <div className="border-b flex justify-between px-10 py-4">
            <Link to={'/blogs'} className="flex flex-col justify-center cursor-pointer">
            
                Notebook
            
            </Link>

            <div className="flex gap-4">
                {button_text==="Publish"?<button onClick={onclickPublish}type="button" className=" text-white bg-slate-800 box-border border border-transparent hover:bg-black focus:ring-4 focus:ring-neutral-tertiary shadow-xs font-medium leading-5 rounded-full text-sm px-4 py-2.5 focus:outline-none">{button_text}</button>
:<Link to={'/publish'}>
                <button type="button" className=" text-white bg-slate-800 box-border border border-transparent hover:bg-black focus:ring-4 focus:ring-neutral-tertiary shadow-xs font-medium leading-5 rounded-full text-sm px-4 py-2.5 focus:outline-none">{button_text}</button>
                </Link>}
                
                <div><Avatar name="harkirat" size={10} text={"md"}/></div>
            </div>
        </div>
    )
}