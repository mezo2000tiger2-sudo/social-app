import React from 'react'
import { Navigate } from 'react-router-dom';

export default function ProtectRegerstiration({children}) {
  if(localStorage.getItem('token') != null){
    return <Navigate to='/home'/>
  }else{
    return children
  }
}
