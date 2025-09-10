import React from "react";
class Ultrfrm extends React.Component
{
    constructor(props)
    {
        super(props)
        this.input=React.createRef()
        this.login=this.login.bind(this);
    }
    login(event)
    {
        event.preventDefault()
        alert("Login Successfully")
    }
    render()
    {
        return(
<form onSubmit={this.login}>
    <label>Username:-</label>
    <input type="text" ref={this.input}></input><br></br>
    <label>Password:-</label>
    <input type="text" ref={this.input}></input><br></br>
    <input type="submit" value="login"></input>
</form>

        )
    }
}
export default Ultrfrm;