// useEffct() = React hook that tell React, DO SOME CODE WHEN (choose one):
//            1. This component re-renders, When a component updates and 
//                    displays again because something changed 
//                    (state, props, parent re-rendered)
//            2. This component mounts(When a component first appears 
//                    on the page, its initial render)
//            3. The state of a value

// useEffect(function, [dependencies])

// 1. useEffect(() => {})  runs after every re-render
// 2. useEffect(() => {}, [])  runs only on mount 
// 3. useEffect(() => {}, [value]) // runs on mount + when value changes

// Uses
// event listeners
// dom manipulation
// subcriptions (real-time updates)
// fetching data from an API
// Clean up when a componenet unmounts

import React, {useState, useEffect} from 'react';

function Component () {

    const [count, setCount] = useState(0);
    const [color, setColor] = useState('green');

    // every time the web rerenders, change the title
    // the webpages title gets turned into Count: #oftimes button clicked
    useEffect(() => {
        document.title =  `Count: ${count} ${color}`;

        // if we wanted to name the web "My counter program" on mount,
        // add [] as the dependencies as we only to name our document
        // once at the start
        // document.title =  `My Counter Program`;

        // we can also add [count] to the dependenciesso that the title 
        // only changes when on mount and when value changes, useful 
        // when you only  what the display to change when the value changes
    
        // now anytime we update the count or the color changes,
        // update the title
    }, [color, count])

    function addCount() {
        setCount(c => c + 1)
    }

    function subtractCount() {
        setCount(c => c - 1);
    }

    function changeColor(){
        setColor(c => c === "green" ? "red" : "green");
    }

    return (<>
        <p style={{color: color}}> Count: {count} </p>
        <button onClick={addCount}>Add</button>
        <button onClick={subtractCount}>Subtract</button>
        <button onClick={changeColor}>Change color</button>
    </>
    );
}

export default Component