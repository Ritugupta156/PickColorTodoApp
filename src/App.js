import { useState } from 'react';
import ToDoList from './ToDoList'

function App() {
  const [lists, setLists] = useState([]);
  const [title, setTitle] = useState('');
  const [color, setColor] = useState('#ffffff');

  function addList() {
    if (title.trim() === '') return;
    setLists(prev => [...prev, { id: prev.length, title, color }]);
    setTitle('');
    setColor('#ffffff');
  }

  function deleteList(id) {
    setLists(prev => prev.filter(l => l.id !== id));
  }

  return (
    <div className="min-h-screen flex flex-col items-center py-10" style={{ backgroundImage: "url('/BG.jpg')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
      <h1 className="text-4xl font-bold text-purple-700 mb-6">My To-Do App</h1>
      <div className="flex gap-2 mb-8 items-center">
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addList()}
          placeholder="List title..."
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
        <div className="relative group">
          <input
            type="color"
            value={color}
            onChange={e => setColor(e.target.value)}
            className="w-10 h-10 rounded cursor-pointer border border-gray-300"
          />
          <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs font-medium px-2 py-1 rounded shadow opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            Pick color
          </span>
        </div>
        <button
          onClick={addList}
          className="px-6 py-2 bg-purple-600 text-white rounded-full shadow hover:bg-purple-700 transition"
        >
          + Add New List
        </button>
      </div>
      <div className="flex flex-wrap gap-6 justify-center">
        {lists.map((l) => <ToDoList key={l.id} title={l.title} color={l.color} deleteList={() => deleteList(l.id)} />)}
      </div>
    </div>
  );
}

export default App;
