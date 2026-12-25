import { Link, useNavigate } from "react-router-dom"
import { LabelledInput } from "./LabelledInput"
import { useState } from "react"
import type { SignupType } from "@goldenbook27/notebook"
import axios from 'axios'
import { BACKEND_URL } from "../config"

export const Auth = ({type}:{type: 'signup'|'signin'})=>{
    const navigate = useNavigate()
    const [signupInputs,setSignupInputs] = useState<SignupType>({
        name:"",
        email:"",
        password:""
    })

    async function sendRequest(){
        try {
            const response = await axios.post(`${BACKEND_URL}/api/v1/user/${type === 'signup' ? 'signup' : 'signin'}`,signupInputs);            
            const jwt = await response.data.jwt
            localStorage.setItem("token",jwt)
            navigate('/blogs')
        } catch (error) {
            alert('Error while signing up'+error)
        }
        

    }
    return(
        <>
            <div className="h-screen flex justify-center flex-col">
                <div className="flex justify-center">
                    <div>
                <div className="px-10">
                    <div className="text-3xl font-extrabold">
                        Create an account
                    </div>
                    <div className="font-light text-slate-500 ">
                        {type==='signup'?"Already have an account? ":"Don't have an account? "}
                        <Link className='pl-2 underline' to={type==='signup'?'/signin':'/signup'}>{type==='signup'?'Log in':'Sign up'}</Link>
                    </div>
                </div>
                <div className="pt-8">
                    {type==='signup'?<LabelledInput label="Name" placeholder="Enter you name" onChange={(e)=>{
                        setSignupInputs({
                            ...signupInputs,
                            name: e.target.value
                        })
                    }}/>:null}
                    <LabelledInput label="Email" placeholder="example@email.com" onChange={(e)=>{
                        setSignupInputs({
                            ...signupInputs,
                            email: e.target.value
                        })
                    }}/>
                    <LabelledInput label="Password" placeholder="Enter your password" type={'password'}onChange={(e)=>{
                        setSignupInputs({
                            ...signupInputs,
                            password: e.target.value
                        })
                    }}/>

                    <button onClick={sendRequest} className="mt-4 w-full bg-black rounded-lg hover:bg-gray-900 text-white font-semibold py-2 px-4 ">
  {type ==="signup"?"Sign Up": "Sign In"}
</button>
                </div>
                </div>
                </div>
               
            </div>
        </>
    )
}