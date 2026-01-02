import React,{useRef,useState} from "react";
import './App.css';

function App(){
  const nameRef = useRef();
  const emailRef = useRef();
  const [data , setData] = useState({});

  function submit(e){
    e.preventDefault();
setData({
  name:nameRef.current.value ,
  email: emailRef.current.value
})
 }

  return(
 <div className="container">
  <form className="form" onSubmit={submit}>
    <h1>Simple Form:</h1>
   <input type="text" placeholder='Enter Your Name' ref={nameRef}/>
   <input type="email" placeholder='Enter Your Email' ref={emailRef} />
   <button>Submit</button>

   {data.name && (
    <div className="output">
      <p><b>Name:</b>{data.name}</p>
      <p><b>Email:</b>{data.email}</p>
    </div>
   )}
  </form>
 </div>
  )
}
export default App;