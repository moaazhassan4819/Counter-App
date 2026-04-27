import { useState } from "react";
import "./Counter.css";

function Counter(){
    const [value, setValue] = useState(0);

    const decreament = () => {
        if (value > 0) {
            setValue(value-1);            
        }
    }

    const increment = () => {
        setValue(value+1);
    }

    const reset = () => {
        setValue(0)
    }

    return(
        <div className="counter">

            <h1>{value}</h1>

            <div className="btn">
                <button onClick={decreament}>
                    <i className="fa-solid fa-minus"></i> Decrement
                </button>

                <button onClick={increment}>
                    <i className="fa-solid fa-plus"></i> Increment
                </button>

                <button onClick={reset}>
                    <i className="fa-solid fa-arrow-rotate-left"></i> Reset
                </button>
            </div>  
            
        </div>
    )
}


export default Counter;
