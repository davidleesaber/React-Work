import React, { useState } from "react";

function MyComponent() {
    // the useState function returns an array with two elements
    // the first element is the current state value
    // the second element is a function that allows 
    // us to update the state value

    // useState can take an initial value as an argument
    // it can be treated as the default/initial value
    let [name, setName] = useState("Guest");

    let [age, setAge] = useState(0);

    let [isStudent, setIsStudent] = useState(false);

    // upating string example
    const updateName = () => {
        name = "SpongeBob";
        console.log(name); // SpongeBob
        // doing the 2 above lines alone will NOT update the value
        // in the Virtual DOM, we need to use the setter function
        setName(name);
    }

    // updating number example
    const updateAge = () => {
        age = age + 1;
        setAge(age);
    }

    // updating boolean example
    const updateSudent = () => {
        isStudent = !isStudent;
        setIsStudent(isStudent);
    }


    return (
        <div>
            <p> Name: {name}</p>
            <button onClick={updateName}> Set Name </button>

            <p> Age: {age}</p>
            <button onClick={updateAge}> Increment Age </button>

            <p> Student: {isStudent ? "Yes" : "No"}</p>
            <button onClick={updateSudent}> Update student status </button>
        </div>
    );
}
export default MyComponent