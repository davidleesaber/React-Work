import React, { useState } from "react";

function Counter() {
    let [count, setCount] = useState(0)

    // increment, decrement, reset functions
    const increment = () => {

        // if we want to increment by 3 this way, it wont work
        // This is because it uses the current state to calculate
        // the next state. set functions do not trigger an update,
        // reach batches together astate updates for performance
        // reasons.
        // NEXT state becomes the current state after an update
        // setCount(count + 1);
        // setCount(count + 1);
        // setCount(count + 1);
        
        // Instead we can use an updater function
        // It takes the CURRENT state to calculate NEXT state,
        // React puts your updater funtion in a queue and
        // during the next render, it will call them in the same order
        setCount( prevCount => prevCount + 1);
        setCount( prevCount => prevCount + 1);
        setCount( prevCount => prevCount + 1);
        // common to use the naming convention of prevState
    }

    const decrement = () => {
        setCount( prevCount => prevCount - 1);
    }

    const reset = () => {
        setCount(0);
        // we can do this: setCount(c => c = 0); but there is no need
        // to use an updater function here since we are not using
        // the previous state to calculate the next state, we are 
        // just resetting it to 0

        // So we dont need an updater functions when we dont need 
        // the previous state to calculate the next state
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