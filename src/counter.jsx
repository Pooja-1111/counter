import { useState } from "react";

function Counter(){
    const [count, setCount] = useState(0);
    const increment = () => {
        setCount(count + 1);
    }
    const decrement = () => {
        setCount(count - 1);
    }
    const reset = () => {
        setCount(0);
    }
    return(
        <div className = "counter">
            <p className="count">{count}</p>
            <button className="bc" onClick={increment}>Increment</button>
            <button className="bc" onClick={decrement}>Decrement</button>
            <button className="bc" onClick={reset}>Reset</button>
        </div>
    );
 }
export default Counter