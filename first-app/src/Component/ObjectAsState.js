//import React from "react";
import React, { useState } from "react";
function ObjectAsState(){
    const[emp,setEmp]=useState({
        rno:1,
        snm:"kajal"
    })

const update=()=>{
    setEmp
        return{rno:2,snm:"pooja"}

    }
    

return(
    <>
     <h3> Roll No:-{emp.rno}</h3>
     <h3> Student Name:-{emp.snm}</h3>
     <button onClick={update}>Click Me</button>
    </>
       );
}
export default  ObjectAsState;