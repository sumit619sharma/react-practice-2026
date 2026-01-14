
import { useServerSearch } from '../hooks/useServerSearch'


export const PostList = () => {

    const {data, error, isLoading, query,setQuery} = useServerSearch('https://jsonplaceholder.typicode.com/posts');

    console.log("posts component rendered");

  return (
    <>
        <input 
            type='text'
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='Search posts...'
         
        />
        {isLoading && <h2>Loading...</h2>}
        {error && <h2>{error}</h2>}
        
        <ul>
            {data.map((post) => (
                <li key={post.id}>
                    <h3>{post.title}</h3>
                    <p>{post.body}</p>
                </li>
            ))}
        </ul>

    </>
  )
}
