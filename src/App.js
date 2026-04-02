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
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 flex flex-col items-center py-10">
      <h1 className="text-4xl font-bold text-purple-700 mb-6">My To-Do App</h1>
      <div className="flex gap-2 mb-8 items-center">
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addList()}
          placeholder="List title..."
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
        <input
          type="color"
          value={color}
          onChange={e => setColor(e.target.value)}
          className="w-10 h-10 rounded cursor-pointer border border-gray-300"
        />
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
