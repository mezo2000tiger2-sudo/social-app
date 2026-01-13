
import './App.css'
import Regestier from './auth/Regestier/Regestier.jsx'
import { createBrowserRouter , RouterProvider } from 'react-router-dom'
import MainLayout from './layout/MainLayout/MainLayout.jsx'
import {HeroUIProvider} from "@heroui/react";
import Home from './pages/Home/Home.jsx'
import Login from './auth/Login/Login.jsx'
import {AuthContextProvider} from './context/AuthContext/AuthContext.jsx'
import Profile from './pages/Profile/Profile.jsx'
import ProtexrRoutes from './pages/ProtexrRoutes/ProtexrRoutes.jsx'
import NotFound from './pages/NotFound/NotFound.jsx'
import SinglePost from './pages/SinglePost/SinglePost.jsx'
import ProtectRegerstiration from './pages/ProtectRegerstiration/ProtectRegerstiration.jsx'
import RePassword from './pages/RePassword/RePassword.jsx'
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'

function App() {
  const router = createBrowserRouter([
    {path:'/',element:<MainLayout/> , children:[
      {index:true, element:<ProtectRegerstiration><Login/></ProtectRegerstiration>},
      {path:'/Regestier',element:<ProtectRegerstiration><Regestier/></ProtectRegerstiration>},
      {path:'/repassword',element:<ProtexrRoutes><RePassword/></ProtexrRoutes>},
      {path:'/home',element: <ProtexrRoutes><Home/></ProtexrRoutes>},
    {path:'/profile',element:<ProtexrRoutes><Profile/></ProtexrRoutes>},
      {path:'/singlepost/:id',element:<ProtexrRoutes><SinglePost/></ProtexrRoutes>},
      {path:'*',element:<NotFound/>},
    ]}
  ]
  )

  const quary = new QueryClient()


  return <>
    <QueryClientProvider client={quary}>

      <HeroUIProvider>
            <AuthContextProvider>

              <RouterProvider router={router}/>
            </AuthContextProvider>

      </HeroUIProvider>
    </QueryClientProvider>
    </>

}

export default App
