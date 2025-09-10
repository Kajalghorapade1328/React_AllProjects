import React from "react";
import { UserContext} from "./App";
function Greet()
{
    return(
<div>
<h3>Greet Component</h3>
<UserContext.Consumer>
    {
        user=>{
            return<p>UserContext:-{user}</p>
        }
    }


</UserContext.Consumer>
</div>

    );
}
export default Greet;