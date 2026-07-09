import { useState } from "react";
import "./todolist.css";

import TodoHeader from "./components/TodoHeader";
import TodoAdder from "./components/TodoAdder";
import TodoList from "./components/TodoList";

function TodoListApp() {
  const [todos, setTodos] = useState([]);

  function addTodo(text) {
    if (text.trim() === "") return;

    setTodos((prevTodos) => [...prevTodos, text]);
  }

  return (
    <div className="todo">
      <TodoHeader />
      <TodoAdder addTodo={addTodo} />
      <TodoList todos={todos} />
    </div>
  );
}

export default TodoListApp;