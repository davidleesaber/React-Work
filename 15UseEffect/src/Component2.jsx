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

// example of useEffect with a return statement
function Component2 () {

    const [width, setWidth] = useState(window.innerWidth);
    const [height, setHeight] = useState(window.innerHeight);

    // without the use of useEffect, we have to add an event listener 
    // that listens for the resize
    // window.addEventListener("resize", handleResize);
    // but this way of doing it will add 1000+ event listeners
    // when resize, NOT good, we need to render only when the component mounts

    // using useEffect
    useEffect(() => {
        window.addEventListener("resize", handleResize);

        // cleanup using return
        // you will return a function, do this code, either before the next
        // rerender or when the component unmounts
        return () => {
            // good to remove the event listener
            window.removeEventListener("resize", handleResize);
        }
    }, []);

    // we can have mutiple event listners
    // add one for if the width or height changes, update the title
    useEffect(() => {
        document.title =  `Size: ${width} x ${height}`;
    }, [width, height]);

    // we need this function because the display doesnt update
    // accordingly as we drag around the window
    function handleResize() {
        setWidth(window.innerWidth);
        setHeight(window.innerHeight);
    }

    return (<>
        <p> Window width: {width}px</p>
        <p> Window height: {height}px</p>
    </>
    );
}

export default Component2