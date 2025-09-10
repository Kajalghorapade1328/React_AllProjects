import React from "react";
function Hello(props)
{
  
  
    return(
        <div>
            <p>Item NO:-{props.item.ino}</p>
            <p>Item Name:-{props.item.inm}</p>
            <p>Item Rate:-{props.item.rate}</p>
    </div>
    );
}
export default Hello;