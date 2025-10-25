
import React, { useState } from "react";

function ColourPicker() {


    let [color, setColor] = useState("#000000");

    const handleColorChange = (event) => {
        setColor(event.target.value);
    }


    return (
        <div className="color-picker-container">
            <h1>Colour Picker</h1>
            <div className="color-display" style={{backgroundColor: color}}>
                <p>Selected Color: {color}</p>
            </div>
            <label>Select a Color:</label>
            {/* Color type input field is built in */}
            <input type="color" value={color} onChange={handleColorChange} />
        </div>
    );
}

export default ColourPicker