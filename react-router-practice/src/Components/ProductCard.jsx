import React from 'react'

const ProductCard = ({image, title}) => {
  return (
    <div className='product-card' style={{border: "1px solid white", padding: "10px", width: "210px",
     display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", margin: "5px"}}>
        <img style={{width: "200px", height: "auto",}} src={image} alt={title} />
        <h3>{title}</h3>
    </div>
  )
}

export default ProductCard