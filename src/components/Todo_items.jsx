import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircle } from '@fortawesome/free-regular-svg-icons'
import { faCircleCheck } from '@fortawesome/free-regular-svg-icons'
import { faTrashCan } from '@fortawesome/free-regular-svg-icons'

const Todo_items = ({text, id, isComplete, deleteTodo, toggle}) => {
  return (
    <div className='flex items-center my-3 gap-2 justify-between' onClick={() =>{
      toggle(id)
    }}>
      <div className='flex gap-2 px-2 cursor-pointer '>
        <FontAwesomeIcon icon={isComplete ? faCircleCheck : faCircle} className="text-2xl text-indigo-400 cursor-pointer" />
        <p className={`${isComplete ? "line-through" : ""}`}>{text}</p>
      </div>
      <FontAwesomeIcon icon={faTrashCan} onClick={() => {
        deleteTodo(id)
      }} className=' w-3.5 mr-4 font-medium text-red-500 text-xl cursor-pointer'/>
    </div>
  )
}

export default Todo_items