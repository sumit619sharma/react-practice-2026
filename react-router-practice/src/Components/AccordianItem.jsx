import React from 'react'
import "../pages/Accordian.css"
const AccordianItem = ({item, isOpen, onToggle}) => {
  return (
    <div className='accordian-item' onClick={onToggle}>
        <h3>{item.title}</h3>
        {isOpen && <p>{item.content}</p>}
    </div>
  )
}

export default AccordianItem