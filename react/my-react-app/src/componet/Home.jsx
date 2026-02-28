import { Buttons } from "./Buttons"
import {sum, multiply, divide} from "./math.js"
import React,{useContext, useEffect, useState} from "react";
import { Context } from "./Context";
export const Home = ()=>
{
    const theme=useContext(Context);
    const [count,setCount]=useState(100);
    
    useEffect(()=>{
        console.log("count has changed:",count);
    },[count]);
    const a=134;
    const b=2;
    const c=sum(a,b);
    const d=multiply(a,b);
    const e=divide(a,b);
    return(
        <div>
                <h1>Home Page - Theme: {theme}</h1>
            <button onClick={()=>setCount(count+1)}>Count:</button>
                <span>{count}</span>
            <button onClick={()=>setCount(count-1)}>decount:</button>
                <span>{count}</span>
            <h2>Welcome to the Home Page</h2>
            <p>This is the main content of the home page.</p>
            <p>Sum of {a} and {b} is {c}</p>
            <p>Multiplication of {a} and {b} is {d}</p>
            <p>Division of {a} and {b} is {e}</p>
            <Buttons/>
        </div>
    )
}
