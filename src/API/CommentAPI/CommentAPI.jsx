import axios from "axios";

export async function CreateCommentAPI(commentContent , id) {
    try {
        const {data} = await axios.post(`https://linked-posts.routemisr.com/comments` , {
            content:commentContent ,
            post:id
        } , {
            headers:{
                token:localStorage.getItem('token')
            }
        })
        console.log(data);
        
        return data
        
    } catch (error) {
        return error
        console.log(error);
    }
    
}
export async function DeleteCommentAPI( id ) {
    try {
        const {data} = await axios.delete(`https://linked-posts.routemisr.com/comments/${id}` ,  {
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
export async function UpdateCommentAPI( postContent,id) {
    try {
        const {data} = await axios.put(`https://linked-posts.routemisr.com/comments/${id}`, {
            content:postContent
        }  ,  {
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