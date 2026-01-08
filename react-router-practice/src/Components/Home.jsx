import React, { useCallback, useState } from 'react'
import { addTodo, deleteTodo} from '../redux/todoSlice'
import { useDispatch, useSelector } from 'react-redux'
import User from './User'

const Home = () => {
  const dispatch = useDispatch();
  const todos = useSelector((state) => state.todos.todos);
  const user = useSelector((state) => state.user.user);
  const [task, setTask] = useState("");
 
  const handleAddToDo = (e) => {
    e.preventDefault();
    console.log("task: ", task);
    dispatch(addTodo({
      id: Date.now(),
      todo: task,
      completed: false,
    }));
  }

  const [count , setCount] = useState(0);

  const handleIncrement =useCallback( () => {
    setCount(count + 1);
  },[])
  
console.log("count out: ", count);
 
const manageCount = () => {
    setInterval(()=> {
      console.log("count: " , count);
      setCount(count+1);
    }, 500);
  }

  function localVariable() {
    let localCount = 0;
    return () => {
      localCount += 1;
      console.log("localCount: ", localCount);
      return localCount;
    }
  }

  return (
    <div>
    <h1>Home</h1> 
    <form onSubmit={handleAddToDo}>
    <input type="text" placeholder='Enter todo' onChange={(e)=> setTask(e.target.value)} />
    <button type='submit'>Add Todo</button>
    
    </form>
    <ul>
      {todos.map((todo) => (
        <li key={todo.id} style={{display: 'flex', justifyContent: "center", gap: "8px"}}>
          {todo.todo}
          <button onClick={() => dispatch(deleteTodo(todo.id))}>Delete</button>
        </li>
      ))}
    </ul>
    
     {/* <User isLoading={false} user={user} /> */}

    <h2>count: {count}</h2>
    <button onClick={manageCount}>click</button>

    </div>

  )
}

export default Home;