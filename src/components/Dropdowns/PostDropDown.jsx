import React from 'react'
import {Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Button} from "@heroui/react";
import { DeletePostAPI } from '../../API/PostsAPI/PostsAPI.jsx';
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
} from "@heroui/react";
import { useState } from 'react'
import { UpdatePostAPI } from '../../API/PostsAPI/PostsAPI.jsx'


export default function PostDropDown( {id , callback } ) {
    const {isOpen, onOpen, onOpenChange} = useDisclosure();

  async function handleDelete(){
    const resp = await DeletePostAPI(id)
    if (resp.message === "success") {
     await callback()
    }
  }


const [postContent, setpostContent] = useState('')
    const [postIMG, setpostIMG] = useState(null)
    const [postIMGURL, setpostIMGURL] = useState(null)
    const [isLoading, setisLoading] = useState(false)


    async function updatePost(e){
        setisLoading(true)
        e.preventDefault()
        console.log('submit' , postContent , postIMG);
        const formdata = new FormData()
        if(postContent.length > 0){

            formdata.append('body' , postContent)
        }else{
            formdata.append('body' , ' ')

        }


        if(postIMG){
            formdata.append('image' , postIMG )
        }
        const resp = await UpdatePostAPI(formdata ,id)
        console.log(resp);
        if(resp.message == "success"){
            setpostContent('')
            setpostIMG(null)
            setpostIMGURL(null)
        }
        await callback()
        setisLoading(false)
    }



    function handleImage(e){
        setpostIMG(e.target.files[0])
        setpostIMGURL(URL.createObjectURL(e.target.files[0]))
        e.target.value = ''
    }


  return (
    <>
    <Dropdown>
      <DropdownTrigger>
        <Button className='bg-white'>...</Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="Static Actions">
        <DropdownItem onPress={onOpen} key="edit">Edit post</DropdownItem>
        <DropdownItem onClick={handleDelete} key="delete" className="text-danger " color="danger">
          Delete post
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
          <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1 text-center">Update Post</ModalHeader>
              <ModalBody>
                <form onSubmit={updatePost}>
                
                    <div className="editor mx-auto bg-gray-50 text-center overflow-auto w-10/12 flex flex-col text-gray-800 border border-gray-300 p-4 shadow-lg max-w-2xl">
                    <h2 className='text-xl font-bold mb-5'>Post</h2>
                  <textarea onChange={(e)=>{setpostContent(e.target.value)}} className="description bg-gray-100 sec p-3 h-30 border border-gray-300 outline-none" spellCheck="false" placeholder="Describe everything about this post here" defaultValue={""} />
                  {/* icons */}
                  {postIMGURL && <div className="w-full text-center my-2 rounded-md overflow-hidden relative">
                    <img src={postIMGURL} alt="" />
                    <svg onClick={() => setpostIMGURL('')} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 absolute top-4 right-4 cursor-pointer">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                  </div>}
                  
                  <input onChange={handleImage} id={id} type="file" className='hidden' />
                  <div className="icons flex text-gray-500 m-2">
                    <svg className="mr-2 cursor-pointer hover:text-gray-700 border rounded-full p-1 h-7" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    <svg className="mr-2 cursor-pointer hover:text-gray-700 border rounded-full p-1 h-7" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <label htmlFor={id}>
                        <svg className="mr-2 cursor-pointer hover:text-gray-700 border rounded-full p-1 h-7" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></svg>
                    </label>
                    <div className="count ml-auto text-gray-400 text-xs font-semibold">0/300</div>
                  </div>
                  
                  {/* buttons */}
                  <div className="buttons flex justify-end">
                    <Button isLoading={isLoading} type='submit' className="btn border border-indigo-500 p-1 px-4 font-semibold cursor-pointer text-gray-200 ml-2 bg-indigo-500">Post</Button>
                  </div>
                </div>
                    </form>
              </ModalBody>
              <ModalFooter>
                <Button color="danger" variant="light" onPress={onClose}>
                  Close
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  )
}
