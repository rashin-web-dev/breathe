"use client"
// import {useStore} from "../../lib/store"
import {useStore} from "../../lib/store"
 import { useState, useEffect } from 'react'; 
export default function Profile() { 
const [isLoading, setIsLoading] = useState(true); 
  // Access the counter store 
// Access the todo store 
const store = useStore();  
const { todos, addTodo, removeTodo, increment, decrement, count } = store;   

// useEffect(() => { 
//    // Fetch todos from API or load from storage 
//    const fetchData = async () => { 
//      try { 
//        // Example - replace with your actual API call 
//        const response = await fetch('/api/todos'); 
//        const data = await response.json(); 
//        store.set({ todos: data }); // Update the store with fetched todos 
//      } catch (error) { 
//        console.error('Error fetching todos:', error); 
//      } finally { 
//        setIsLoading(false); 
//      } 
//    }; 
//    fetchData(); 
//  }, []);
//   if (isLoading) { 
//    return <div>Loading todos...</div>; 
//  }  
return ( 
    <div> 
      <h1>Counter: {count}</h1> 
      {/* <button onClick={increment}>Increment</button> 
      <button onClick={decrement}>Decrement</button>  */}
  <h2>Todo List</h2> 
  {/* <ul> 
    {todos.map((todo) => ( 
      <li key={todo.id}> 
        {todo.text} 
        <button onClick={() => removeTodo(todo.id)}>Delete</button> 
      </li> 
    ))} 
  </ul>  */}
  {/* <input  
    type="text"  
    placeholder="Add todo..."  
    onKeyDown={(e) => {  
      if (e.key === 'Enter') {  
        addTodo(e.target.value);  
        e.target.value = '';  
      }  
    }
}  
  />  */}
</div> 
); 
} 