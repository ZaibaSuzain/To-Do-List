import React, { useState } from "react";

function ToDolist(){
    const [tasks, setTasks] = useState(["Eat","Walk"]);
    const [newTask, setNewTask] = useState("");

    function handleInputChange(event){
        setNewTask(event.target.value);
    }

    function addTask(){
       if(newTask.trim() !== ""){
        setTasks([...tasks, newTask]);
        setNewTask("");
       }
    }
    function taskCompleted(index){
        const updatedTasks = tasks.filter((_, i) => i!== index);
        setTasks(updatedTasks);
    }

    
    function moveTaskUp(index){
        if(index > 0){
            const updatedTasks = [...tasks];
            [updatedTasks[index-1], updatedTasks[index]] = [updatedTasks[index],updatedTasks[index-1]];
            setTasks(updatedTasks);
        }
    }
     function moveTaskDown(index){
        if(index < tasks.length - 1){
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index+1]] = [updatedTasks[index+1], updatedTasks[index]];
            setTasks(updatedTasks);
    }
}
    return(
    <div className="app">
        <h1>To-Do-List</h1>
        <div className="input">
            <input
                type='text'
                placeholder="Enter a task..."
                value={newTask}
                onChange={handleInputChange}
                />
            <button className="add" onClick={addTask}>Add</button>
            
            </div>
            <ol>
                {tasks.map((task, index) => (
                    <li key={index}>
                        {task}
                 
                        <button className="done" onClick={() =>
             taskCompleted(index)}>Done</button>
                        <button className="moveUp" onClick={() =>
             moveTaskUp(index)}>Up</button>  
                       <button className="moveDown" onClick={() =>
           moveTaskDown(index)}>Down</button>                                                
                    </li>
                ))}
            </ol>
            </div>
    );
}
export default ToDolist