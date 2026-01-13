import React from 'react'
import { useParams } from 'react-router-dom';
import { SinglePostAPI } from '../../API/PostsAPI/PostsAPI.jsx';
import { useEffect, useState } from 'react';
import PostCard from '../../card/PostCard/PostCard.jsx';
import LoadingCard from '../../card/LoadingCard/LoadingCard.jsx';

export default function SinglePost() {
    let {id}=useParams()
    const [PostDetails, setPostDetails] = useState(null)
    

    async function getSinglePost(){
      const response = await SinglePostAPI(id);
      if(response.message === "success"){
        setPostDetails(response.post)
      }
    }

    useEffect(() => {
      getSinglePost()
    }, [])
    return (
    <>
        {PostDetails ? <PostCard callback={getSinglePost} allcomments={true} post={PostDetails}/> : <LoadingCard/>}
    </>
  )
}
