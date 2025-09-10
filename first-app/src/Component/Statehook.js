import React from "react";
import {useState} from "react";
function Statehook(){
    const[count,setCount]=useState(0)
    const [color,setColor]=useState("Red")
    return(
    <>
<h2> count:-{count}</h2>
<h2>Color:-{color}</h2>
<button onClick={()=>setCount(count+1)}>Count{count}</button>
<button onClick={()=>setColor("blue")}>change</button>
<button onClick={()=>setCount(count-1)}>Count</button>
</>

    );
}
export default Statehook;