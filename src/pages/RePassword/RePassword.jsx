import React from 'react'
import {Input , Select, SelectItem, Button} from "@heroui/react";
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {schema} from './../../auth/RePasswordSchema/RePasswordSchema.jsx'
import {changePasswordAPI} from "../../API/RegestierAPI/RegestierAPI.jsx";
import { useState } from "react";
import {useNavigate ,Link} from "react-router-dom"


export default function RePassword() {
    const [APIerror, setAPIerror] = useState(null)
  const [isloading, setisloading] = useState(false)
  const navigate = useNavigate()
       
        
        const { handleSubmit , register , formState:{errors ,touchedFields}} =  useForm({
          defaultValues:{
            
            password:'',
            newPassword:'',
            
          },
          resolver: zodResolver(schema),
          mode:"onChange",
          reValidateMode:'onChange'
        })

      
  async function rePasswordFunc(data){
    // setisloading(true)
    console.log('submit ' , data.newPassword);
    const API = await changePasswordAPI(data.password , data.newPassword)
    if(API.message == 'success'){
      setAPIerror(null)
      navigate('/home')
    } else{
      setAPIerror(API.data.error)
    }
    setisloading(false)
   }

  return (
    <>
    <div className=" z-50 fixed inset-0 bg-linear-to-r from-pink-500 via-purple-500 to-indigo-500 min-h-screen px-6 flex items-center justify-center">

      <form onSubmit={handleSubmit(rePasswordFunc)} className='relative z-50 '>
  <div className="bg-white p-8 relative z-50 rounded-lg shadow-lg  sm:w-md mx-2">
    <h1 className="text-2xl font-bold text-indigo-500 mb-6 text-center">New Password</h1>
    
    
    <div className="mb-4">
      <Input label="Password" isInvalid={Boolean(errors.password) && touchedFields.password} errorMessage={errors.password?.message} {...register('password')} type="password"  variant="faded"/>
    </div>
    <div className="mb-4">
      <Input label="newPassword" isInvalid={Boolean(errors.newPassword) && touchedFields.newPassword} errorMessage={errors.newPassword?.message} {...register('newPassword')} type="password"  variant="faded"/>
    </div>
    
    
    <p className="text-red-600 mb-4 text-center">{APIerror}</p>
    <Button isLoading={isloading} type="submit" className="bg-indigo-500 shadow-lg shadow-indigo-500/50 text-white p-2 rounded-lg font-semibold w-full hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-100">Send</Button>
  </div>
      </form>

    </div>
    </>
  )
}
