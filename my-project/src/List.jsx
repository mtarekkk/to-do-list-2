import Card from "./Card";
import React, { useState } from "react";

const initialTodos = [
  {
    id: 1,
    title: "المهمة الاولى",
    details: "مرحبا هذه هي المهمة الاولى",
    isCompleted: false,
  },
  {
    id: 2,
    title: "المهمة الثانية",
    details: "مرحبا هذه هي المهمة الثانية",
    isCompleted: false,
  },
  {
    id: 3,
    title: "المهمة الثالثة",
    details: "مرحبا هذه هي المهمة الثالثة",
    isCompleted: false,
  },
];

export default function List() {

  const [todos, setTodos] = useState(initialTodos);
  const [title, setTitle] = useState("");

  function handleAddClick() {
    if (title.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      title: title,
      details: "",
      isCompleted: false,
    };

    setTodos([...todos, newTodo]);
    setTitle("");
  }
  function handleDeleteClick(todoId) {
  const confirmDelete = window.confirm("هل أنت متأكد أنك تريد حذف المهمة؟");

  if (confirmDelete) {
    const updatedTodos = todos.filter((t) => t.id !== todoId);
    setTodos(updatedTodos);
  }
}

  function handleCheckClick(todoId) {
  const updatedTodos = todos.map((t) => {
    if (t.id == todoId) {
      t.isCompleted = !t.isCompleted;
    }
    return t;
  });

  setTodos(updatedTodos);
}

  const todosJsx = todos.map((t) => (
    <Card
      key={t.id}
      todo={t}
      handleCheck={handleCheckClick}
      handleDelete={handleDeleteClick}
    />
  ));

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-[550px] h-[600px] bg-white rounded-lg shadow-2xl p-6 flex flex-col">
        <h1 className="text-5xl font-bold text-center mb-4">مهامي</h1>

        <hr className="mb-4" />

        <div className="flex-1 overflow-auto">
          {todosJsx}
        </div>

        <div className="flex gap-3 mt-4">
          <input
            type="text"
            placeholder="أضف مهمة جديدة..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-md"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <button id="submit"
            className="px-4 py-2 bg-indigo-800 text-white rounded-md"
            onClick={handleAddClick}
          >
            إضافة
          </button>
        </div>
      </div>
    </div>
  );
}
