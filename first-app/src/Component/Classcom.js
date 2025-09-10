import React from "react";
class Classcom extends React.Component{
    render()
    {
        return(
        <div>
       <h1>Hello From Component</h1>
      <h2>Name:-{this.props.nm}</h2>
      <h3>Addrss:-{this.props.addr}</h3>
        </div>
        );
    }
}
export default Classcom;