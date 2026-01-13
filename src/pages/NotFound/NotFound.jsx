import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className='bg-linear-to-r z-50 fixed inset-0 from-pink-500 via-purple-500 to-indigo-500 min-h-screen flex items-center justify-center'>
        <div class="text-center">
    <h1 class="text-9xl font-extrabold text-white">404</h1>
    <p class="text-2xl text-white mt-4">Oops! Page not found.</p>
    <p class="text-white mt-2">The page you're looking for doesn't exist or has been moved.</p>
    {localStorage.getItem('token') != null ?
      <Link to='/home' class="mt-6 inline-block px-6 py-3 bg-white text-purple-600 rounded-lg text-lg font-semibold hover:bg-gray-200 transition-colors ml-4">go home</Link>
      : <Link to='/' class="mt-6 inline-block px-6 py-3 bg-white text-purple-600 rounded-lg text-lg font-semibold hover:bg-gray-200 transition-colors ml-4">go to regestier</Link>

    }
  </div>
    </div>
  )
}
