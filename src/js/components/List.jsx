import React from "react"
import ToDoItem from "./ToDoItem"

const List = ({tasks, deleteTasks,}) => {
    return (
        <ul>
            {tasks.map((tasks, index) => (
                <ToDoItem key={index} task={tasks} number={index + 1} onRemove={() => deleteTasks(index)}/>
            ))}
        </ul>
    );
};

export default List;