function Food(){
    {/* When inside of the return statement we have to use 
        curly braces to insert Javascript, but when outside of it
        we can type in plain Javascript, example below with const */}

    const food1 = "Orange";
    const food2 = "Banana";


    {/* In the return statement if we want to use the variables above,
        we must put them in curly braces since its javascript in the
        return statement*/}
    return (
        <ul>
            <li>Apple</li>
            <li>{food1}</li>    
            <li>{food2.toUpperCase()}</li>  
        </ul>
    );

}

export default Food