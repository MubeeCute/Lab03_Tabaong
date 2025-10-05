// src/App.jsx
import React from "react";
import TodoList from "./Components/TodoList";
import "./index.css"; // basic styles

export default function App() {
  return (
    <div className="app">
      <TodoList />
    </div>
  );
}
