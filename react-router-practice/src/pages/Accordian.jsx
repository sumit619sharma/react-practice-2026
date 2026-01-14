import React, { useState } from 'react'
import { items } from '../data/accordianData'
import AccordianItem from '../Components/AccordianItem'
import "./Accordian.css"
const Accordian = () => {
    const [openItems, setOpenItems] = useState([]);

    const handleToggle = (id) => {
        setOpenItems((prevOpenItems) => {
            if(prevOpenItems.includes(id)) {
                return prevOpenItems.filter(itemId => itemId !== id);
            } else {
                return [...prevOpenItems, id];
            }
        })
    }

  return (
    <div>
        <h2>Accordian Component</h2>
        <div className='accordian-container'>
        {items.map((item) => (
            <AccordianItem key={item.id} item={item}
             isOpen={openItems.includes(item.id)} 
             onToggle={() => handleToggle(item.id)} />
        ))}
        </div>
    </div>
  )
}

export default Accordian