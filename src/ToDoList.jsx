import React, { useState } from "react";
import ToDoItems from "./ToDoItems";

function ToDoList({ title, color, deleteList }) {
    const [tasks, setTasks] = useState([]);
    const [task, setTask] = useState('');

    function addTask() {
        if (task.trim() !== '') {
            const newTask = {
                id: tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1,
                task: task,
                completed: false
            };
            setTasks([...tasks, newTask]);
            setTask('');
        }
    }

    function deleteTask(id) {
        setTasks(tasks.filter(t => t.id !== id));
    }

    return (
        <div className="rounded-2xl shadow-lg p-6 w-80 h-96 flex flex-col" style={{ backgroundColor: color }}>
            <div className="flex items-center justify-between mb-4">
                <h1 className="text-xl font-semibold tracking-wide text-purple-700 truncate">{title}</h1>
                <button onClick={deleteList} className="text-red-400 hover:text-red-600 font-bold text-lg transition">✕</button>
            </div>
            <div className="flex gap-2 mb-4">
                <input
                    value={task}
                    onChange={e => setTask(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && addTask()}
                    placeholder="Enter a task..."
                    className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
                <button
                    onClick={addTask}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm hover:bg-purple-700 transition"
                >
                    Add
                </button>
            </div>
            <ol className="space-y-2 list-decimal list-inside overflow-y-auto flex-1">
                {tasks.map((t) =>
                    <ToDoItems key={t.id} id={t.id} task={t.task} deleteTask={deleteTask} />
                )}
            </ol>
        </div>
    );
}

export default ToDoList;
