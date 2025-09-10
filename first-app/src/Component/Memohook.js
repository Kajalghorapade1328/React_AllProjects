import { useMemo,useState } from "react";
import { Button } from "react-bootstrap";
function Memohook()
{
    const [cnt1,setCnt1]=useState(0)
    const[cnt2,setCnt2]=useState(0)
    {
    setCnt1(cnt1+1)
    }
    const incr1=()=>{
        setCnt1(cnt1+1)
    }
    const incr2=()=>{
        setCnt2(cnt2+1)
    }
    const isEven=useMemo(()=>
    {
        let i=1
        while(i<20)i++
        return cnt1%2==0
    },[cnt1]
    
    )
    return(
<div>
<Button onClick={incr1}>Count1:-{cnt1}</Button>
<span>{isEven?'Even':'odd'}</span><br></br>
<Button onClick={incr2}>Count2:-{cnt2}</Button>

</div>

    );
}
export default Memohook