import { useState, useEffect } from 'react';

export const useServerSearch = (apiUrl) => {
    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [query, setQuery] = useState('');

        

    useEffect(() => {
        
        if(!query) {
            setData([]);
            return;
        }

        // debounce search requests
        const timerId = setTimeout(async() => {
            setIsLoading(true);
            setError(null);

            try {
                const res = await fetch(`${apiUrl}?search=${query}`);
                if(!res.ok) {
                    throw new Error('Error fetching data');
                }
                const result = await res.json();
                setData(result);
                setIsLoading(false);
                
            } catch (error) {
                 setError(error.message);
            } finally {

            }
        }, 400);

        return () => clearTimeout(timerId);

    }, [apiUrl, query]);


    return {data, isLoading, error, query, setQuery};
};