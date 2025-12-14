import { useState } from "react";
 function Count(){
    const [count , setCount] = useState(0);
    return(
        <div className="counter">
            <h2> Count: {count} </h2>
            <div className="button">
            <button className="inc" onClick={ () => setCount(count + 1)}>
                Increament +
            </button>
            <button className="dec" onClick={ () => setCount(count - 1)}>
                Decrement -
            </button>
        </div>
        </div>
    );
 }
 export default Count;