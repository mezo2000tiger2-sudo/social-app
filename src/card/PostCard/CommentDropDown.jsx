import React from 'react'
import {Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Button} from "@heroui/react";
import { DeleteCommentAPI } from '../../API/CommentAPI/CommentAPI.jsx';
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
} from "@heroui/react";
import { useState } from 'react'
import {UpdateCommentAPI} from '../../API/CommentAPI/CommentAPI.jsx'


export default function CommentDropDown({id , callback}) {
    const {isOpen, onOpen, onOpenChange} = useDisclosure();

  async function handleDelete(){
    console.log(id);
    const resp = await DeleteCommentAPI(id)
    console.log(resp);
    if (resp.message == "success") {
      await callback()
    }
  }
  






  const [postContent, setpostContent] = useState('')
      const [isLoading, setisLoading] = useState(false)
  
  
      async function updatePost(e){
          setisLoading(true)
          e.preventDefault()
          console.log('submit' , postContent );
          
  

          const resp = await UpdateCommentAPI(postContent ,id)
          console.log(resp);
          if(resp.message == "success"){
              setpostContent('')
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
        <DropdownItem onPress={onOpen} key="edit">Edit comment</DropdownItem>
        <DropdownItem  onClick={handleDelete} key="delete" className="text-danger" color="danger">
          Delete comment
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>

    <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
            <ModalContent>
              {(onClose) => (
                <>
                  <ModalHeader className="flex flex-col gap-1 text-center">Update comment</ModalHeader>
                  <ModalBody>
                    <form onSubmit={updatePost}>
                    
                        <div className="editor mx-auto bg-gray-50 text-center overflow-auto w-10/12 flex flex-col text-gray-800 border border-gray-300 p-4 shadow-lg max-w-2xl">
                        <h2 className='text-xl font-bold mb-5'>comment</h2>
                      <textarea onChange={(e)=>{setpostContent(e.target.value)}} className="description bg-gray-100 sec p-3 h-30 border border-gray-300 outline-none" spellCheck="false" placeholder="Describe everything about this comment here" defaultValue={""} />

                      
                      
               
                      {/* buttons */}
                      <div className="buttons flex justify-end">
                        <Button isLoading={isLoading} type='submit' className="btn mt-4 border border-indigo-500 p-1 px-4 font-semibold cursor-pointer text-gray-200 ml-2 bg-indigo-500">Post</Button>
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
