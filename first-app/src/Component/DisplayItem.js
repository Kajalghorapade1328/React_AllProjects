export default function DisplayItem(props){
    return(
    <table className="table">
    <thead>
<tr>
<th> Sr.No</th>
<th> ID</th>
<th>Name</th>
<th> country</th>
</tr>
</thead>
<tbody>
    {
        props.employees.map((data,index)=>{
            return(
                <tr key={index}>
             <td>{index+1}</td>
             <td>{data.id}</td>
             <td>{data.name}</td>
             <td>{data.country}</td>
                </tr>

            );
        })
        
    }
</tbody>
    </table>
   
    )
}
