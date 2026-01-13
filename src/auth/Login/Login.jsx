
import {Input , Select, SelectItem, Button} from "@heroui/react";
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {LoginShema} from './LoginShema.jsx'
import LoginAPI from "../../API/LoginAPI/LoginAPI.jsx"
import { useState  } from "react";
import {useNavigate , Link} from "react-router-dom"
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext/AuthContext.jsx";


export default function Login() {
  const [APIerror, setAPIerror] = useState(null)
  const [isloading, setisloading] = useState(false)
  const navigate = useNavigate()
  const {setuserToken , userToken , setuserEmail} = useContext(AuthContext)
       
        
        const { handleSubmit , register , formState:{errors ,touchedFields}} =  useForm({
          defaultValues:{
            email:'',
            password:''
          },
          resolver: zodResolver(LoginShema),
          mode:"onChange",
          reValidateMode:'onChange'
        })

      
  async function formSubmmition(data){
    setisloading(true)
    console.log('submit ' , data);
    const API = await LoginAPI(data)
    if(API.message == 'success'){
      setAPIerror(null)
      localStorage.setItem('token' , API.token)
      localStorage.setItem('email' , data.email)
      setuserToken(API.token)
      setuserEmail(data.email)
      navigate('/home')
    } else{
      setAPIerror(API.error)
    }
    setisloading(false)
  }

  return (
    <>
    <div className="bg-linear-to-r z-50 fixed inset-0 px-3 from-pink-500 via-purple-500 to-indigo-500 min-h-screen flex items-center justify-center">

      <form onSubmit={handleSubmit(formSubmmition)} className='relative z-50 px-4'>
  <div className="bg-white p-8 relative z-50 rounded-lg shadow-lg sm:w-md mx-2">
    <h1 className="text-2xl font-bold text-indigo-500 mb-6 text-center">Login now</h1>

    <div className="mb-4">
      <Input isInvalid={Boolean(errors.email) && touchedFields.email} errorMessage={errors.email?.message} label="Email" {...register('email',)} type="email" variant="faded" />
    </div>
    <div className="mb-6">
      <Input label="Password" isInvalid={Boolean(errors.password) && touchedFields.password} errorMessage={errors.password?.message} {...register('password')} type="password"  variant="faded"/>
    </div>
    <p className="text-red-600 mb-6 text-center">{APIerror}</p>
    <Button isLoading={isloading} type="submit" className="bg-indigo-500 shadow-lg shadow-indigo-500/50 text-white p-2 rounded-lg font-semibold w-full hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-100">Send</Button>
    <p className="text-center mt-4"> don't have account? <Link className="text-sky-400 hover:underline" to={'/Regestier'}>Regestier</Link></p>
  </div>
      </form>

    </div>


    </>
  )
}
