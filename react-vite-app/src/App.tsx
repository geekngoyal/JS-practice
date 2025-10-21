import { useState } from "react"
import SingleTask from "./Tasks";
import './index.css'
let lastTaskId = 0;

export interface Task {
    taskName: string;
    isTaskCompleted: boolean;
    id: number;
}

function App() {
    const [newTaskInput, setNewTaskInput] = useState<string>('');
    const [tasks, setTasks] = useState<Task[]>([]);
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setNewTaskInput(e.target.value);
    }

    const handleCreateTask = () => {
        const newTask: Task = { taskName: newTaskInput, isTaskCompleted: false, id: ++lastTaskId };
        setTasks([...tasks, newTask]);
        setNewTaskInput('');
    }

    const completeTask = (id: number) => {
        const newTasks = JSON.parse(JSON.stringify(tasks));
        newTasks.forEach((task: Task) => {
            if(task.id === id) {
                task.isTaskCompleted = true;
            }
        })
        setTasks(newTasks);
    }

    const cancelTask = (id: number) => {
        let newTasks = [...tasks];
        newTasks = newTasks.filter((task: Task) => task.id !== id);
        setTasks(newTasks);
    }

    return (
        <>
            <div>
                <input onChange={handleChange} value={newTaskInput} />
                <button onClick={handleCreateTask}>Create task</button>
            </div>
            {tasks.map((task: Task) => <SingleTask taskName={task.taskName} isTaskCompleted={task.isTaskCompleted} id={task.id} completeTask={completeTask} cancelTask = {cancelTask} key = {task.id}/>)}
        </>
    )
}

export default App
