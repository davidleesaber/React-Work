import React, {useState, useEffect, useRef} from 'react';

function Stopwatch() {


    // this will keep track of if the stopwatch is running
    const [isRunning, setIsRunning] = useState(false); 
    // this will track the amount of time elapsed
    const [elapsedTime, setElapsedTime] = useState(0);

    // since we are working with intervals, we need to clear it
    // if we are not using it. We can useRef to create a constant
    const intervalIDRef = useRef(null);
    const startTimeRef = useRef(0);

    useEffect(() => {
        // to reset this interval, we need to keep track of it using
        // intervalIDRef
        if (isRunning){
            // after every 10 ms perform the code below
            setInterval(() => {
                setElapsedTime(Date.now - startTimeRef.current);
            }, 10);
        }

        // to reset this interval, we need to keep track of it using
        // intervalIDRef
        return () => {
            clearInterval(intervalIDRef.current);
        }

    }, [isRunning]); // So when we mount a component and IsRunning ever changes
                    // we will perform this code

    function start() {
        setIsRunning(true);
        startTimeRef.current = Date.now() - elapsedTime;
    }
    function stop() {
        setIsRunning(false);
    }

    function reset()  {
        setElapsedTime(0);
        setIsRunning(false);
    }

    function formatTime() {
        let hours = Math.floor(elapsedTime / (1000 * 60 *60))
        let minutes = Math.floor(elapsedTime / (1000 * 60) % 60)
        let seconds = Math.floor(elapsedTime / (1000) % 60)
        let ms = Math.floor((elapsedTime % 1000) / 10)


        return `${minutes} : ${seconds} : ${ms}`;
    }

    return(
        <>
            <div className='stopwatch'>
                <div className='display'> 
                    {formatTime()}
                </div>
                <div className='controls'>
                    <button className='start-button' onClick={start}>Start</button>
                    <button className='stop-button' onClick={stop}>Stop</button>
                    <button className='reset-button' onClick={reset}>Reset</button>
                </div>
            </div>
    
        </>
    );
}

export default Stopwatch