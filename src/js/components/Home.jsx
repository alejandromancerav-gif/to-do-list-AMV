import React, {useState} from "react";
import List from "./List";
import ToDoItem from "./ToDoItem";
import Footer from "./Footer";


//create your first component
const Home = () => {
	const [inputValue, setInputValue] = useState("")
	const [tasks, setTasks] = useState([]);

	const handleAddTask = (e) => {
		if (e.key === 'Enter' && inputValue.trim() !== "") {
			setTasks([...tasks, inputValue]);
			setInputValue("");
		}
	};

	const deleteTasks = (indexParaBorrar) => {
		setTasks(tasks.filter((_, index) => index !== indexParaBorrar));
	}
	
	return (
		<div className="container">
			<h1>To-do List:</h1>
			<div className="todo-box">
					<input 
						type="text"
						value={inputValue}
						onChange={(e) => setInputValue(e.target.value)}
						onKeyDown={handleAddTask}
						placeholder="What needs to be done?"
					/>
					<List tasks = {tasks} deleteTasks = {deleteTasks}/>
					<Footer count={tasks.length}/>
			</div>
		</div>
	);
};

export default Home;