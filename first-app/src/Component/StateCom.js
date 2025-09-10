import React from "react";
class StateCom extends React.Component{
    constructor()
    {
        super()
        this.state={msg:"Hello EveryOne"}
    }
    change(){
        this.setState({msg:"Bye Bye All........"})
    }
    render()
    {
        return(
     <div>
    <h1>{this.state.msg}</h1>
<button onClick={()=>{this.change()}}>Click Me</button>
     </div>
        );
    }
}
export default StateCom;