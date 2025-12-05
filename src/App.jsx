
import './App.css'
import Batsman from './Batsman';
import User from './User';
import { Suspense } from "react";

const fetchUsers= async()=>{
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  return res.json();
}

function App() {

  const userPromise = fetchUsers();

  function Click(){
    alert("i am clicked");
  }
  const click =()=>{
    alert("This is arrow function for click");
  }
  return (
    <>
      <h1>Vite + React</h1>
       
      <Suspense fallback={ <h3>Loading ...</h3>
      }>
        <User userPromise={userPromise}></User>

      </Suspense>


      <Batsman></Batsman>

    


      <button onClick={Click}>Click Me</button>
      <button onClick={function Click(){alert("Clicked me")}}>Click Me 2</button> <br />
      <button onClick={click}>Click here</button>
    </>
  )
}

export default App
