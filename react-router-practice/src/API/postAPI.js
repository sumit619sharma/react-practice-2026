

export const getProducts = async () => {
    
        const resp = await fetch("https://dummyjson.com/products?limit=200");
        const data = await resp.json();
        return data.products;
     
}