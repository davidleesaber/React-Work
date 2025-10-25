

function Button() {
    // create an inner function
    // const handleClick = () => console.log("OUCH!")

    // secopnd function, it will have a parameter: name
    const handleClick2 = (name) => console.log(`${name} stop clicking me`)
    
    // add an on click event handler
    // when we click the button, call the handleClick function
    // add () => means that when we click on the button, do this

    // example 2
    // if we want more than 1 line for a function, we need to use {}
    let count = 0
    const handleClick = (name) => {
        if (count < 3) {
            count++;
            console.log(`${name}, you clicked me ${count} times`)
        }
        else{
            console.log(`${name} stop clicking me`)
        }
    }

    // click events are automatically equipped with an event argument e
    const handleClick3 = (e) => {
        e.target.textContent = "ouch";
    }

    return (
        /* <button onClick={() => handleClick2("david")}>Click Me</button> */

        // gotta pass e to handleClick3
        // we can use onDoubleClick event handler to make it so that the button changes to ouch when double clicked
        <button onDoubleClick={(e) =>handleClick3(e)}>Click Me</button>
    );
}

export default Button