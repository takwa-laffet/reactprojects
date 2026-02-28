import { useContext } from "react"
import { Context } from "./Context";
export const Buttons =()=>{
    const v= useContext(Context);
    const click =()=>{
        alert("Button Clicked!")
    }
    return(
        <div>
            <h1>{v}</h1>
            <button onClick={click}>Cliiiiiiiiiiiiiiiiiiiiiiiiiiiiiick Me</button>
        </div>
    )
}