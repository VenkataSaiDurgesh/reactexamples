import { useState } from 'react';
function Order() {
    //const ono:number=101
     const [ono,setOno]=useState(0);
     function change(){
        setOno(500);
     }
  return (
    <div>
     <b>The order number is:{ono}</b> 
     <button onClick={change}>Change Order Number</button>
    </div>
  )
}

export default Order