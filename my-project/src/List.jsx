import Card from "./Card";
import React, { useState } from "react";
import { useEffect } from "react";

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
  const [showEditModal, setShowEditModal] = useState(false);
const [editTodo, setEditTodo] = useState(null);
const [editTitle, setEditTitle] = useState("");
const [editDetails, setEditDetails] = useState("");
const [filter, setFilter] = useState("all");

  const [todos, setTodos] = useState(() => {
  const storedTodos = localStorage.getItem("todos");
  return storedTodos ? JSON.parse(storedTodos) : initialTodos;
});

  const [title, setTitle] = useState("");

  function handleEditClick(todo) {
  setEditTodo(todo);
  setEditTitle(todo.title);
  setEditDetails(todo.details);
  setShowEditModal(true);
}
useEffect(() => {
  localStorage.setItem("todos", JSON.stringify(todos));
}, [todos]);

function handleUpdateTodo() {
  const updatedTodos = todos.map((t) =>
    t.id === editTodo.id
      ? { ...t, title: editTitle, details: editDetails }
      : t
  );

  setTodos(updatedTodos);
  setShowEditModal(false);
}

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

  const filteredTodos = todos.filter((t) => {
  if (filter === "completed") return t.isCompleted;
  if (filter === "notCompleted") return !t.isCompleted;
  return true;
});
const todosJsx = filteredTodos.map((t) => (
  <Card
    key={t.id}
    todo={t}
    handleCheck={handleCheckClick}
    handleDelete={handleDeleteClick}
    handleEdit={handleEditClick}
  />
));

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-[550px] h-[600px] bg-white rounded-lg shadow-2xl p-6 flex flex-col">
        <h1 className="text-5xl font-bold text-center mb-4">مهامي</h1>
        <div className="flex justify-center gap-3 mb-4">

  <button
    onClick={() => setFilter("all")}
    className={`px-3 py-1 rounded ${
      filter === "all"
        ? "bg-indigo-800 text-black"
        : "bg-gray-200"
    }`}
  >
    الكل
  </button>

  <button
    onClick={() => setFilter("completed")}
    className={`px-3 py-1 rounded ${
      filter === "completed"
        ? "bg-indigo-800 text-black"
        : "bg-gray-200"
    }`}
  >
    المنجز
  </button>

  <button
    onClick={() => setFilter("notCompleted")}
    className={`px-3 py-1 rounded ${
      filter === "notCompleted"
        ? "bg-indigo-800 text-black"
        : "bg-gray-200"
    }`}
  >
    غير المنجز
  </button>

</div>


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
      {showEditModal && (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
    <div className="bg-white p-6 rounded-lg w-[400px]">
      
      <h2 className="text-xl mb-4">تعديل المهمة</h2>

      <input
        type="text"
        className="w-full border p-2 mb-3"
        value={editTitle}
        onChange={(e) => setEditTitle(e.target.value)}
      />

      <textarea
        className="w-full border p-2 mb-3"
        value={editDetails}
        onChange={(e) => setEditDetails(e.target.value)}
      />

      <div className="flex justify-end gap-2">
        <button
          onClick={() => setShowEditModal(false)}
          className="px-3 py-1 bg-gray-300 rounded"
        >
          إلغاء
        </button>

        <button
          onClick={handleUpdateTodo}
          className="px-3 py-1 bg-indigo-800 text-indigo-800 rounded"
        >
          حفظ
        </button>
      </div>

    </div>
  </div>
)}

    </div>
  );
}
