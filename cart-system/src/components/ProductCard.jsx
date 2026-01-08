import React from 'react'
import './ProductCard.css'
import { addItem } from '../redux/cartSlice'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'


const ProductCard = ({image, title, price,id, }) => {
    const dispatch = useDispatch();
           
    const cartItems = useSelector((state) => state.cart.items);
   const isInCart = cartItems.find((item) => item.id === id);
    const handleAddToCart = () => {
        dispatch(addItem({id, image, title, price}));
    }
    
  return (
    <div className='product-item'>
        <img src={image} alt={title} />
        <h3>{title}</h3>
        <div className='product-info'>
        <p>${price}</p>
        
        <button 
            onClick={handleAddToCart}
            style={{backgroundColor: "green", padding:"5px"}}>Add to Cart
            </button>
        
       
            </div>
        {isInCart && <button style={{marginTop: "5px", width: "100%"}}> <Link to="/cart">View Cart</Link></button>}
       
    </div>
  )
}

export default ProductCard