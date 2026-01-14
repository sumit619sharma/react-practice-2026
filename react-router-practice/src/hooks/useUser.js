import { useState, useEffect, use } from 'react';

const useUser = () => {
    const [user ,setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

    useEffect(() => {

        const fetchUser  =async() => {
            setLoading(true);
            setError(null);

            try {
                const result = await fetch(`https://dummyjson.com/users/1`);
                if(!result.ok) {
                    throw new Error('Failed to fetch user data');
                }
                const data = await result.json();
                setUser(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }
        fetchUser();
    },[]);


return {user, loading, error};
};

export default useUser;