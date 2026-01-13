import React from 'react'
import userImage from './../../assets/Untitled.jpg'
import CommentDropDown from '../../card/PostCard/CommentDropDown.jsx';
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext/AuthContext.jsx';

export default function Comment({comment , id , callback}) {
  const {userData} = useContext(AuthContext)
  
  return (
    <div className="w-full h-16 my-2 relative  items-center flex justify-between border-2 border-gray-200 rounded-lg px-3 py-10  ">
        <div className="flex my-4">
          <img onError={(e)=>{e.target.src= userImage }} className=" rounded-full w-10 h-10 mr-3" src={comment?.commentCreator.photo}  />
          <div>    
            <h3 className="text-md font-semibold ">{comment?.commentCreator.name}</h3>
            <p className="text-xs text-gray-500">{comment?.createdAt.split('.').slice(0,1).join('  ').replace('T' , ' ')}</p>
            <p>{comment?.content}</p>
          </div>
        </div>
        {comment.commentCreator._id == userData._id && userData._id == id && <CommentDropDown callback={callback} id={comment._id} />}
      </div>
  )
}
