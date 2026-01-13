
import axios from "axios";

export async function PostsAPI() {
    try {
        const {data} = await axios.get('https://linked-posts.routemisr.com/posts' , {
            headers:{
                token:localStorage.getItem('token')
            } ,
            params:{
                limit:30 ,
                sort:'-createdAt' 
            }
        })
        return data
        
    } catch (error) {
        return error
    }
    
}

export async function SinglePostAPI(id) {
    try {
        const {data} = await axios.get(`https://linked-posts.routemisr.com/posts/${id}` , {
            headers:{
                token:localStorage.getItem('token')
            }
        })
        console.log(data);
        
        return data
        
    } catch (error) {
        console.log(error);
        return error
    }
    
}
export async function createPostAPI(formdata) {
    try {
        const {data} = await axios.post(`https://linked-posts.routemisr.com/posts` , formdata ,  {
            headers:{
                token:localStorage.getItem('token')
            }
        })
        console.log(data);
        
        return data
        
    } catch (error) {
        console.log(error);
        return error
    }
    
}
export async function DeletePostAPI(id) {
    try {
        const {data} = await axios.delete(`https://linked-posts.routemisr.com/posts/${id}`  ,  {
            headers:{
                token:localStorage.getItem('token')
            }
        })
        console.log(data);
        
        return data
        
    } catch (error) {
        console.log(error);
        return error
    }
    
}
export async function UpdatePostAPI( formdata,id) {
    try {
        const {data} = await axios.put(`https://linked-posts.routemisr.com/posts/${id}`, formdata  ,  {
            headers:{
                token:localStorage.getItem('token')
            }
        })
        console.log(data);
        
        return data
        
    } catch (error) {
        console.log(error);
        return error
    }
    
}