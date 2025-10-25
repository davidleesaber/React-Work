import React, {useState, useEffect} from 'react';

function DigitalClock() {

    const [time, setTime] = useState(new Date());

    useEffect(() => {
        // create an intercal that updates once every second
        const intervalId = setInterval(() => {
            setTime(new Date());
        }, 1000)

        // add a clean up function
        return () => {
            clearInterval(intervalId);
        }
    }, []); // only start a timer when we mount a component

    function formatTime() {
        let hours = time.getHours();
        let minutes = time.getMinutes();
        let seconds = time.getSeconds();
        let meridiem = hours >= 12 ? "PM" : "AM";

        return `${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)} ${meridiem}`;
    }

    function padZero(number) {
        return (number < 10 ? "0" : "") + number
    }
    return (
        <>
        <div className="clock-container">
            <div className="clock">
                <span> {formatTime()} </span>
            </div>
        </div>
        
        </>
    );
}

export default DigitalClock