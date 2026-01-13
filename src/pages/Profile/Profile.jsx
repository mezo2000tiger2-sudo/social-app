import React from 'react'
import { useContext , useEffect } from 'react'
import { AuthContext  } from '../../context/AuthContext/AuthContext.jsx'
import { GetLoggedUserPostsAPI } from '../../API/RegestierAPI/RegestierAPI.jsx'
import { useState } from 'react'
import PostCard from '../../card/PostCard/PostCard.jsx'
import LoadingCard from '../../card/LoadingCard/LoadingCard.jsx'
import {UploadUserPhotoAPI} from '../../API/RegestierAPI/RegestierAPI.jsx'
import { useNavigate } from 'react-router-dom'
import {Button} from "@heroui/react";


export default function Profile() {
  const {userData , userPhoto, setuserPhoto ,getUserData} = useContext(AuthContext)
  const [userPosts, setuserPosts] = useState(null)
  const navigate = useNavigate()


  async function getUserPosts(){
    const resp = await GetLoggedUserPostsAPI()
    console.log(resp.posts);
    setuserPosts(resp.posts)
    
  }

  async function handlePhoto(e){
    const file = e.target.files[0];
    console.log(file);
    e.target.value = null;
    const formData = new FormData();
    formData.append('photo' , file)
    const reps = await UploadUserPhotoAPI(formData)
    console.log(reps);
    if(reps.message === 'success'){
      getUserData()

    }
  }

  
    

  useEffect(() => {
    getUserPosts()
  }, [])
  
  
  return (
    <div className="bg-linear-to-r from-pink-500 via-purple-500 to-indigo-500  font-sans min-h-screen w-full gap-6 pt-50   flex-column justify-center items-center">
      {userPosts?.length > 0 ? <div className="card w-2/3 mx-auto rounded-xl bg-white flex flex-col   shadow-xl pb-6 mb-10 hover:shadow">
  <div className='relative inline-block mx-auto -mt-20 '>
  <img className="w-32 h-32 bg-center bg-cover rounded-full border-8 border-white" src={userPhoto} alt="" />
  <input className='hidden' onChange={handlePhoto} id='UPhoto' type="file" />
  <label  htmlFor="UPhoto">

  <div className='absolute top-0 left-full -ml-10 group bg-gray-50  rounded-full p-2 text-black flex justify-center items-center cursor-pointer hover:bg-gray-100 transition-all duration-300 border-3 border-gray-200 overflow-hidden'>
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-5 text-black ">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
    <p className='ml-0 font-semibold whitespace-nowrap opacity-0 max-w-0 group-hover:opacity-100 group-hover:max-w-xs group-hover:ml-2 transition-all duration-300'>Add photo</p>
  </div>
  </label>
</div>
    <div className="text-center mt-2 text-3xl font-medium">{userData?.name}</div>
    <div className="text-center mt-2 font-semibold text-sm">{userData?.email}</div>
    <div className="text-center  font-semibold text-lg my-2 mb-0.5">date of birth:</div>
    <div className="text-center font-normal text-lg">{userData?.dateOfBirth.split('T')[0]}</div>
    <div className="px-6 text-center mt-2 font-semibold text-sm">
      <p>
        account created at: 
      </p>
      <p className='font-light'>{userData?.createdAt.split('T')[0]}</p>
        <Button onClick={()=>{navigate('/repassword')}} className='w-full mt-4' variant='ghost' color="danger">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12a7.5 7.5 0 0 0 15 0m-15 0a7.5 7.5 0 1 1 15 0m-15 0H3m16.5 0H21m-1.5 0H12m-8.457 3.077 1.41-.513m14.095-5.13 1.41-.513M5.106 17.785l1.15-.964m11.49-9.642 1.149-.964M7.501 19.795l.75-1.3m7.5-12.99.75-1.3m-6.063 16.658.26-1.477m2.605-14.772.26-1.477m0 17.726-.26-1.477M10.698 4.614l-.26-1.477M16.5 19.794l-.75-1.299M7.5 4.205 12 12m6.894 5.785-1.149-.964M6.256 7.178l-1.15-.964m15.352 8.864-1.41-.513M4.954 9.435l-1.41-.514M12.002 12l-3.75 6.495" />
          </svg>
          Change password</Button>

    </div>
  </div> : <LoadingCard />}
 <div className='card w-2/3 rounded-xl mx-auto bg-gray-100  shadow-xl pb-6 hover:shadow'>
    {userPosts?.length > 0? userPosts.map((post)=>{return <PostCard callback={getUserPosts} allcomments={false} key={post.id} post={post}/>}) : <LoadingCard/>}
  </div>
</div>



  )
}
