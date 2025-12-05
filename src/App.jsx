
import './App.css'
import Batsman from './Batsman';


function App() {
  function Click(){
    alert("i am clicked");
  }
  const click =()=>{
    alert("This is arrow function for click");
  }
  return (
    <>
      <h1>Vite + React</h1>
      <Batsman></Batsman>

    


      <button onClick={Click}>Click Me</button>
      <button onClick={function Click(){alert("Clicked me")}}>Click Me 2</button> <br />
      <button onClick={click}>Click here</button>
    </>
  )
}

export default App
