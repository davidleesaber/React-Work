
import React, {useState, useEffect, useRef} from 'react';

function Component() {

    // useState causes a rerender each time a state value changes
    // let [number, setNumber] = useState(0);

    // to by pass that, use useRef
    // if you a value through ref, you can set the currect ref object's value 
    // to that
    // the ref should have a reasonable name
    const inputRef = useRef(null);
    console.log(inputRef);

    const inputRef2 = useRef(null);
    const inputRef3 = useRef(null);

    // using useEffect to check everytime a compoenent is rendered
    useEffect(() => {
        console.log("Component Rendered");
        console.log(inputRef);
    });

    function handleClick() {
        // every time we click the button, increase the value of the 
        // current ref property by 1
        //ref.current++;
        //console.log(ref.current);

        inputRef.current.focus();
        // now when we click the button, the input box turns yellow
        inputRef.current.style.backgroundColor = 'yellow';
        // just make it so it resets the only 2 boxes' colors
        inputRef2.current.style.backgroundColor = '';
        inputRef3.current.style.backgroundColor = '';
    }

        function handleClick2() {
        // every time we click the button, increase the value of the 
        // current ref property by 1
        //ref.current++;
        //console.log(ref.current);

        inputRef2.current.focus();
        // now when we click the button, the input box turns yellow
        inputRef2.current.style.backgroundColor = 'yellow';
        inputRef.current.style.backgroundColor = '';
        inputRef3.current.style.backgroundColor = '';
    }

        function handleClick3() {
        // every time we click the button, increase the value of the 
        // current ref property by 1
        //ref.current++;
        //console.log(ref.current);

        inputRef3.current.focus();
        // now when we click the button, the input box turns yellow
        inputRef3.current.style.backgroundColor = 'yellow';

        inputRef2.current.style.backgroundColor = '';
        inputRef.current.style.backgroundColor = '';
    }

    return (
        <div>
            <button onClick={handleClick}> Click me</button>

            <input ref={inputRef}/>

            <button onClick={handleClick2}> Click me</button>

            <input ref={inputRef2}/>

            <button onClick={handleClick3}> Click me</button>

            <input ref={inputRef3}/>
        </div>
    );   

}
export default Component;