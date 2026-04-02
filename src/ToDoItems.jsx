function ToDoItems({ id, task, deleteTask }) {
    return (
        <li className="flex items-center justify-between bg-white/60 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 tracking-wide">
            <span>{task}</span>
            <button
                onClick={() => deleteTask(id)}
                className="ml-2 text-red-400 hover:text-red-600 font-bold transition"
            >
                ✕
            </button>
        </li>
    );
}

export default ToDoItems;
