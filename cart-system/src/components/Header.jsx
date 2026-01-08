import React, { use } from 'react'
import { useSelector } from 'react-redux'

const Header = () => {
  
    const itemsCount = useSelector((state) => state.cart.items.length);
    console.log("itemsCount in Header:", itemsCount);
    return (
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 20px', borderBottom: '1px solid #ccc'}}>
        <h2>Amazon</h2>
        <div>
            <span >Cart Items {itemsCount>0 ? `: ${itemsCount}` : ''}</span>
        </div>
    </div>
  )
}

export default Header