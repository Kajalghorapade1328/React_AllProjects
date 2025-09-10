import React from "react";
import { useState,useEffect } from "react";
import { Button } from "react-bootstrap";
function Hookeffect()
{
const [price,setPrice]=useState(0);
const[Amt,setAmt]=useState(0);
useEffect(()=>{

    console.log("Use effet called");
    setAmt(()=>price*20);
});
return(
    <div>
<Button variant="primary" onClick={()=>setPrice((prv)=>prv+20)}>
ChangePrice
</Button>
<h2>price:{price}</h2>
<h3>Calculated rate{Amt}</h3>
</div>
);
}
export default  Hookeffect;