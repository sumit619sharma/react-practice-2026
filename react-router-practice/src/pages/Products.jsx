import React, { useEffect, useState } from 'react'
import * as productAPI from '../API/postAPI'
import ProductCard from '../Components/ProductCard';

const LIMIT = 20;

const Products = () => {

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);

    const fetchProducts = async () => {
        setLoading(true);
        setError(null);
        try {
            const products = await productAPI.getProducts();
            
            setData(products);            
        } catch (error) {
            console.log("Error fetching products:", error);
            setError("Failed to fetch products.");
        } finally {
            setLoading(false);
        }    
    }

    useEffect(() => {
        fetchProducts();
    },[])

    if (loading) {
        return <div>Loading...</div>;
    }
    if (error) {
        return <div>Error: {error}</div>;
    }



    let totalProducts = data.length;
    let totalPages = Math.ceil(totalProducts / LIMIT);
    let start = (currentPage - 1) * LIMIT;
    let end = start + LIMIT;
    let pagination = new Array(totalPages).fill(0);




  return (
    <div>
        <h1>Products</h1>
        <div style={{textAlign:"center", marginBottom: "20px"}}>
            {pagination.map((_,ind) => <button style={{padding:"10px", margin: "2px"}} key={ind}
                onClick={() => setCurrentPage(ind+1)}
                >
                {ind + 1}
            </button>)}
        </div>
        <div className="product-grid" style={{display: "flex",  alignItems: "center", flexWrap: "wrap",
            
        }}>
            {data.length > 0 ? (
                data.slice(start, end).map((p) => <ProductCard key={p.id} image={p.thumbnail} title={p.title} />)
            ) : <h2>No products found.</h2>}
        </div>
    </div>
  )
}

export default Products