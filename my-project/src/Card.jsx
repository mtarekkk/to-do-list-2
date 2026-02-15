import React from "react";

export default function Card({todo,handleCheck,handleDelete,handleEdit}) {
    function handleCheckClick(){
        handleCheck(todo.id);
    }
  return (
    <div className="bg-indigo-800 text-white rounded-lg shadow-md p-4 flex justify-between items-center mb-4">
      
      <div>
        <h2 className="font-[var(--font-alexandria)] text-3xl">{todo.title}</h2>
        <p className="font-[var(--font-alexandria)] text-1.5xl">
          {todo.details}
        </p>
      </div>

      <div className="flex gap-2">
        <button
  className="w-9 h-9 bg-white text-red-600 rounded-full flex items-center justify-center hover:bg-red-100 transition"
  onClick={() => handleDelete(todo.id)}
>
  🗑
</button>

<button onClick={() => handleEdit(todo)}
  className="w-9 h-9 bg-white text-blue-600 rounded-full flex items-center justify-center hover:bg-blue-100 transition"
>
  ✏️
</button>


        <button
  className={`w-9 h-9 rounded-full flex items-center justify-center transition
    ${todo.isCompleted
      ? "bg-white text-black"
      : "bg-white text-green-500 hover:bg-green-600"}
  `}
  onClick={() => handleCheck(todo.id)}
>
  ✓
</button>

      </div>

    </div>
  );
}
