import React from 'react'
import axios from "axios";

export default async function LoginAPI(datauser) {
    try {
        const {data} = await axios.post("https://linked-posts.routemisr.com/users/signin" , datauser)
        return data ;
        
    } catch (error) {
        return error.response.data ;
        
        
    }
}
