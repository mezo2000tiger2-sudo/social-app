
import PostCard from "../../card/PostCard/PostCard.jsx";
import { useEffect } from "react";
import { PostsAPI } from "../../API/PostsAPI/PostsAPI.jsx";
import { useState } from "react";
import LoadingCard from "../../card/LoadingCard/LoadingCard.jsx";
import CreatePost from "../../components/CreatePost/CreatePost.jsx";


export default function Home() {

  const [allPosts, setallPosts] = useState([])

  async function getAllPosts(){
    const response = await PostsAPI()
    if(response.message =="success"){
      setallPosts(response.posts)
    }
  }
  useEffect(() => {
    
  getAllPosts()
    
  }, [])
  
  return (
    <>
    <div className="bg-linear-to-r from-pink-500 via-purple-500 to-indigo-500 pt-5">
    <CreatePost callback={getAllPosts}/>
      {allPosts.length > 0? allPosts.map((post)=>{return <PostCard callback={getAllPosts} allcomments={false} key={post.id} post={post}/>}) : <LoadingCard/>}
    </div>


    </>
  );

}
