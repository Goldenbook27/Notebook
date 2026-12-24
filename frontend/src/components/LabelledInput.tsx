import type { ChangeEvent } from "react"

interface LabelledInputType{
    label : string,
     placeholder : string, 
     onChange: (e:ChangeEvent<HTMLInputElement>)=>void,
     type?: string
}

export const LabelledInput = ({label, placeholder,onChange,type}:LabelledInputType)=>{
    return(
        <>
       <div>
  <label className="block mb-2 text-sm  text-gray-900 font-semibold">
    {label}
  </label>

  <input
    onChange={onChange}
    type={type ||"text"}
    className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 placeholder-gray-500 focus:border-gray-900  "
    placeholder={placeholder}
    required
  />
</div>
        </>
    )
}