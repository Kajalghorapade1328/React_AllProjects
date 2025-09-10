import React from "react";
class Counter extends React.Component{
    constructor()
    {
        super()
        this.state={cnt:0}
    }
    add()
    {
        this.setState({cnt:this.state.cnt+1})
    }
    sub()
    {
        this.setState({cnt:this.state.cnt-1})
    }
    render()
    {
        return(
            <div>
         Counter:-{this.state.cnt}<p></p>
<button onClick={()=>this.add()}Add></button>
<button onClick={()=>this.sub()}Sub></button>
            </div>
        );
    }
}
export default Counter;