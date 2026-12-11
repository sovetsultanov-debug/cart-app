"use client";
import { useReducer, useState } from "react";
import  TodoItem  from "./TodoItem";
import { todoReducer } from "./todoReducer";

export default function TodoApp() {
  const [todos, dispatch] = useReducer(todoReducer, []);
  const [text, setText] = useState("");

    function handleAdd() {
        dispatch({ type: "add", text });
        setText("");
    }

    return (
    <div className="mx-auto mt-10 w-full max-w-md rounded-2xl border border-white/10 bg-zinc-900/80 p-6 shadow-2xl shadow-black/50 backdrop-blur">
      <h2 className="text-2xl font-semibold tracking-tight text-white">Todo App</h2>
      <p className="mt-1 text-sm text-zinc-400">{todos.length} tasks</p>

      <div className="mt-5 flex gap-2">
        <input
          className="flex-1 rounded-xl border border-white/10 bg-zinc-950 px-4 py-2.5 text-white placeholder:text-zinc-500 outline-none transition focus:border-indigo-500"
          placeholder="New task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
        />
        <button
          className="rounded-xl bg-white px-4 py-2.5 font-medium text-black transition hover:bg-zinc-200 active:scale-95"
          onClick={handleAdd}
        >
          Add Todo
        </button>
      </div>

      <ul className="mt-5 space-y-2">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            text={todo.text}
            done={todo.done}
            onToggle={() => dispatch({ type: "toggle", id: todo.id })}
            onDelete={() => dispatch({ type: "delete", id: todo.id })}
          />
        ))}
      </ul>
    </div>
  );
}