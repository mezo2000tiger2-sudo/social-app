
import axios from "axios";

export default  async function RegestierAPI(datauser) {
    
    try {
        const {data}= await axios.post("https://linked-posts.routemisr.com/users/signup" , datauser)
    console.log(data.message);
    return data ;
    } catch (error) {
        console.log(error.response.data.error);
        return error.response.data ;
    }
    

}
export   async function GetLoggedUserAPI() {
    
    try {
        const {data}= await axios.get("https://linked-posts.routemisr.com/users/profile-data"  ,{
            headers:{
                token:localStorage.getItem('token')
            }
        })
    return data ;
    } catch (error) {
        console.log(error);
        return error.response ;
    }
    

}
export   async function GetLoggedUserPostsAPI() {
    
    try {
        const {data}= await axios.get("https://linked-posts.routemisr.com/users/664bcf3e33da217c4af21f00/posts?limit=7"  ,{
            headers:{
                token:localStorage.getItem('token')
            }
        })
    return data ;
    } catch (error) {
        console.log(error);
        return error.response ;
    }
    

}
export async function UploadUserPhotoAPI(formData) {
    
    try {
        const {data}= await axios.put("https://linked-posts.routemisr.com/users/upload-photo" , formData  ,{
            headers:{
                token:localStorage.getItem('token')
            }
        })
    return data ;
    } catch (error) {
        console.log(error);
        return error.response ;
    }
    

}
export async function changePasswordAPI(password , newPassword) {
    
    try {
        const {data}= await axios.patch("https://linked-posts.routemisr.com/users/change-password" , {
            
            password:password,
            newPassword:newPassword
            
            }  ,{
            headers:{
                token:localStorage.getItem('token')
            }
        })
    return data ;
    } catch (error) {
        console.log(error.response.data.error);
        return error.response ;
    }
    

}


