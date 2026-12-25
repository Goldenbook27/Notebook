import { useState } from "react";
import { Appbar } from "../components/Appbar";
import { BACKEND_URL } from "../config";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export const Publish = ()=>{
      const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
    const navigate = useNavigate();

    const onclickPublish = async () => {
    try {
      const response = await axios.post(
        `${BACKEND_URL}/api/v1/blog/`,
        { title, content },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      );

      const blogId = response.data.id;
      navigate(`/blog/${blogId}`);

    } catch (error) {
      console.error("Failed to publish blog:", error);
    }
  };
    return(
        <div>
            <Appbar button_text="Publish" onclickPublish={onclickPublish}/>
            <div className="w-full flex justify-center pt-12 px-6">
            <div className="w-full max-w-3xl">

                <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full text-5xl font-serif
                    placeholder:text-gray-400 text-gray-900
                    outline-none border-none bg-transparent"
                />

                <textarea
                    placeholder="Tell your story..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="w-full min-h-[500px] mt-5 resize-none
                    text-2xl font-serif text-gray-900
                    placeholder:text-gray-400
                    outline-none border-none bg-transparent"
                />

            </div>
        </div>
        </div>
    )
}