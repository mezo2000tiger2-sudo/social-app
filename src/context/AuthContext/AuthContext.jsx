
import { createContext , useState , useEffect } from 'react'
import { GetLoggedUserAPI } from '../../API/RegestierAPI/RegestierAPI.jsx'


export const AuthContext = createContext()  



export function AuthContextProvider({ children }) {
    const [userToken, setuserToken] = useState(null)

    const [userEmail, setuserEmail] = useState(null)
    const [userData, setuserData] = useState(null)
    const [userPhoto, setuserPhoto] = useState(null)

    async function getUserData(){
        const resp = await GetLoggedUserAPI()
        console.log(resp);
        setuserData(resp?.user)
        setuserPhoto(resp?.user.photo)
    }

    useEffect(() => {
       if (localStorage.getItem('token') != null ) {
        setuserToken(localStorage.getItem('token'))
        getUserData()
        
    }

    if (localStorage.getItem('email') != null ) {
        setuserEmail(localStorage.getItem('email'))
    }
    }, [userToken])
    

   

    return <AuthContext.Provider value={{userToken , setuserToken , userEmail , setuserEmail , userData, setuserData , userPhoto, setuserPhoto , getUserData}}>
        {children}
    </AuthContext.Provider>
}
