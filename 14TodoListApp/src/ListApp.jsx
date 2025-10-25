import React, {useState} from 'react';

function ListApp() {

    const [tasks, setTasks] = useState(["eat", "shower"]);
    const [newTask, setNewTask] = useState("");


    function handleInputChange(event) {
        setNewTask(event.target.value)
    }

    function addTask() {
        // checking if the task name is and empty string
        if (newTask.trim() != ""){
            setTasks(t => [...t, newTask]);
            // to reset the text box to empty string
            setNewTask("");
        }
    }

    function deleteTask(index) {
        // filter the tasks array to get an array with the element at index
        const updatedTasks = tasks.filter((_, i) => i !== index)

        // set our tasks to the array without task at index
        setTasks(updatedTasks);
    }

    function moveTaskUp(index) {
        if (index > 0) {
            const updatedTasks= [...tasks];
            // we are going to swap 2 elements in an array
            [updatedTasks[index], updatedTasks[index - 1]] = 
            [updatedTasks[index - 1], updatedTasks[index]];
            // set our tasks list to the restructured list
            setTasks(updatedTasks);
        }

    }

    function moveTaskDown(index) {
        if (index < tasks.length - 1) {
            const updatedTasks= [...tasks];
            // we are going to swap 2 elements in an array
            [updatedTasks[index], updatedTasks[index + 1]] = 
            [updatedTasks[index + 1], updatedTasks[index]];
            // set our tasks list to the restructured list
            setTasks(updatedTasks);
        }
    }

    return (
        <>
        <div className="to-do-list">
            <h1> To-Do-List </h1>

            <div>
                <input 
                    type="text" placeholder="Enter a task..."
                    value={newTask}
                    onChange={handleInputChange}/>
                <button 
                    className="add-button"
                    onClick={addTask}> Add </button>
            </div>
            <ol>
                {tasks.map((task, index) => 
                    <li 
                        key={index}>
                            <span className="text">
                                {task}
                            </span>
                            <button 
                                className='delete-button'
                                onClick={() => deleteTask(index)}>  
                                Delete 
                            </button> 
                            <button 
                                className='move-button'
                                onClick={() => moveTaskUp(index)}>  
                                UP 
                            </button>
                            <button 
                                className='move-button'
                                onClick={() => moveTaskDown(index)}>  
                                DOWN 
                            </button> 
                    </li>)}
            </ol>
        </div>
        </>
    );

}

export default ListApp