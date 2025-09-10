import React from "react";
import { useState,useEffect } from "react";
function Effecthook()
{
    const[cnt,setCnt]=useState(0)
    useEffect(()=>{

        setTimeout(()=>{
            setCnt((count=>count+1))},1000)
            
        }
   
    )
    return(
<h1> count:-{cnt}</h1>

    )
}
export default Effecthook