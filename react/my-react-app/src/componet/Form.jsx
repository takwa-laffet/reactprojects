import React,{useState,useRef} from "react";
export function Form(){
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const [age,setAge]=useState("");
    const InputFocus = useRef(null);
    const handleFocus=()=>{
        InputFocus.current.focus();
    };
return(
<div>
    <input ref={InputFocus} type="text" placeholder="Name" onChange={(e)=>setName(e.target.value)}/>
    <input type="email" placeholder="Email" onChange={(e)=>setEmail(e.target.value)}/>
    <input type="number" placeholder="Age" onChange={(e)=>setAge(e.target.value)}/>
    <button onClick={()=>alert(`Name: ${name}, Email: ${email}, Age: ${age}`)}>Submit</button>
<input  type="text"/>
<button onClick={handleFocus}>Focus Input</button>
</div>
);
}