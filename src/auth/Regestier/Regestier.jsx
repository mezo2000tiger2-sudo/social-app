
import {Input , Select, SelectItem, Button} from "@heroui/react";
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {schema} from './Shema.jsx'
import RegestierAPI from "../../API/RegestierAPI/RegestierAPI.jsx";
import { useState } from "react";
import {useNavigate ,Link} from "react-router-dom"





export default function Regestier() {
  const [APIerror, setAPIerror] = useState(null)
  const [isloading, setisloading] = useState(false)
  const navigate = useNavigate()
       
        
        const { handleSubmit , register , formState:{errors ,touchedFields}} =  useForm({
          defaultValues:{
            name:'',
            email:'',
            password:'',
            rePassword:'',
            dateOfBirth:'',
            gender:''
          },
          resolver: zodResolver(schema),
          mode:"onChange",
          reValidateMode:'onChange'
        })

      
  async function formSubmmition(data){
    setisloading(true)
    console.log('submit ' , data);
    const API = await RegestierAPI(data)
    if(API.message == 'success'){
      setAPIerror(null)
      navigate('/login')
    } else{
      setAPIerror(API.error)
    }
    setisloading(false)
  }

  return (
    <>
    <div className=" z-50 fixed inset-0 bg-linear-to-r from-pink-500 via-purple-500 to-indigo-500 min-h-screen px-6 flex items-center justify-center">

      <form onSubmit={handleSubmit(formSubmmition)} className='relative z-50 px-4'>
  <div className="bg-white p-8 relative z-50 rounded-lg shadow-lg sm:w-md mx-2">
    <h1 className="text-2xl font-bold text-indigo-500 mb-6 text-center">Regestier now</h1>
    <div className="mb-4">
      <Input isInvalid={Boolean(errors.name) && touchedFields.name}  errorMessage={errors.name?.message} label="name"  {...register('name')} type="text" variant="faded" />
    </div>
    <div className="mb-4">
      <Input isInvalid={Boolean(errors.email) && touchedFields.email} errorMessage={errors.email?.message} label="Email" {...register('email',)} type="email" variant="faded" />
    </div>
    <div className="mb-4">
      <Input label="Password" isInvalid={Boolean(errors.password) && touchedFields.password} errorMessage={errors.password?.message} {...register('password')} type="password"  variant="faded"/>
    </div>
    <div className="mb-4">
      <Input label="RePassword" isInvalid={Boolean(errors.rePassword) && touchedFields.rePassword} errorMessage={errors.rePassword?.message} {...register('rePassword')} type="password"  variant="faded"/>
    </div>
    <div className="flex mb-6 gap-4">
      <Input label="date of birth" isInvalid={Boolean(errors.dateOfBirth) && touchedFields.dateOfBirth} errorMessage={errors.dateOfBirth?.message} {...register('dateOfBirth')} type="date"  variant="faded"/>
        <Select className="max-w-xs" label="Select gender" isInvalid={Boolean(errors.gender) && touchedFields.gender} errorMessage={errors.gender?.message} {...register('gender')} variant="faded">
          <SelectItem key='male'>Male</SelectItem>
          <SelectItem key='female'>Female</SelectItem>
      </Select>
    </div>
    <p className="text-red-600 mb-4 text-center">{APIerror}</p>
    <Button isLoading={isloading} type="submit" className="bg-indigo-500 shadow-lg shadow-indigo-500/50 text-white p-2 rounded-lg font-semibold w-full hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-100">Send</Button>
        <p className="text-center mt-4"> do have account? <Link className="text-sky-400 hover:underline" to={'/'}>Login</Link></p>
  </div>
      </form>

    </div>


    </>
  )
}
