import { useState } from 'react';
export default function Counter(){
    const [count,setCount] = useState(0);
    function handleAdd(){
        setCount(count+1)
    }
    const styleThis ={
        border:'2px solid yellow'
    }
    return(
        <div style={styleThis}>
            <h3>Count : {count}</h3>
            <button onClick={handleAdd}>Add : </button>
        </div>
    )
}