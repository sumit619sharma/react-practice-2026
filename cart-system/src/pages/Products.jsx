import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard';
import './Products.css';
const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const getProducts = async () => {
        setError(null);
        try {
            const resp = await fetch(`https://dummyjson.com/products`);
            const data = await resp.json();
            setProducts(data.products);
        } catch (error) {
            setError("Failed to fetch products");
        } finally {
            setLoading(false);
        }
        
    };

    useEffect(() => {
        getProducts();
    }, []);

  return (<>
    <h1>Products</h1>
    {
        loading ? <h3>Loading...</h3> : error ? <h3>error: {error}</h3> :
        <div className='product-list'>  
            {
                products.map((product) => (
                    <ProductCard
                        key={product.id}
                        image={product.thumbnail}
                        title={product.title}
                        price={product.price}
                        id={product.id}
                    />
                ))
            }
        </div>  
    }
    </>
  )
}

export default Products