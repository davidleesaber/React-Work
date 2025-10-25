import React, { useState } from "react";

function Counter() {
    let [count, setCount] = useState(0)

    // increment, decrement, reset functions
    const increment = () => {
        setCount(count + 1);
    }

    const decrement = () => {
        setCount(count - 1);
    }

    const reset = () => {
        setCount(0);
    }

    return (
        <div className="counter-container">
            <p className="count-display"> {count} </p>
            <button className="count-button" onClick={decrement}> Decrement </button>
            <button className="count-button" onClick={increment}> Increment</button>
            <button className="count-button" onClick={reset}> Reset </button>

        </div>
    );
}
export default Counter