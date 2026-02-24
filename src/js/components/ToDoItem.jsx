import React from "react"

const ToDoItem = ({task, onRemove, number}) => {
    return (
        <li className="task-item">
            <div>
                <span className="task-number">{number}.</span>
                {task}
            </div>
            
            <button className="delete-button" onClick={onRemove}>X</button>
        </li>     
    );
};

export default ToDoItem;