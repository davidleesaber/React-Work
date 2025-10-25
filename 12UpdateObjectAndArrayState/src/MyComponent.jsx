import React, {useState} from 'react';

function MyComponent () {

    // passing in object as param
    const [car, setCar] = useState({year: 2021, 
                                    make: "Toyota", 
                                    model: "Corolla H",})

    // create a handler to change the properties of the object
    function handleYearChange(event) {

        // ...car bascially places the original object in the setCar(),
        // it would look like: setCar({year: 2021, 
        //                            make: "Toyota", 
        //                            model: "Corolla H,
        //                            year: 2025});
        // and then we set the year after because react only takes the 
        // lastest year property bc it doesnt allow for duplicate properties
        // use an updater function for good practice
        // wrap the object in () so that javascript doesnt think you are 
        // trying to write a multiline statement
        setCar(c => ({...c, year:event.target.value}));
        // use c as naming convention for previous state
    }

    function handleMakeChange(event) {
        setCar(c => ({...c, make:event.target.value}))
    }

    function handleModelChange(event) {
        setCar(c => ({...c, model:event.target.value}))
    }
    //____________________array updating section___________________

    // set it to an array initially
    const [foods, setFoods] = useState(["Apple", "Orange", "Banana"]);

    function handleAddFood() {
        const newFood = document.getElementById("foodInput").value;
        // remove the text you inputed after clicking the add button
        document.getElementById("foodInput").value = "";

        setFoods(f => [...f, newFood]);
    }

    // need index parameter to hel pdeletion
    function handleRemoveFood(index) {

        // i is the index but we have to name it i to avoid naming conflicts
        // since we dont use the elements parameter replace it with _ to
        // ignore it
        setFoods(f => f.filter((_, i) => i != index))
    }

    return (
        <>
        <div>
            <p> Your favorite car is {car.year} {car.make} {car.model} </p>

            {/* input for the car year*/}
            <input type="number" value={car.year} onChange={handleYearChange}/><br/>
            <input type="text" value={car.make} onChange={handleMakeChange}/><br/>
            <input type="text" value={car.model} onChange={handleModelChange}/><br/>
        </div>
        
        <div>
            <h2>List of Food</h2>
            <ul>
                {foods.map((food, index) => 
                <li key={index} onClick={() => handleRemoveFood(index)}>
                    {food}
                    </li>)}
            </ul>
            <input type="text" id='foodInput' palceholder="enter food name"/>
            <button onClick={handleAddFood}> Add food </button>
        </div>
        </>
    );

}

export default MyComponent