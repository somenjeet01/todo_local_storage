import { useState, useEffect } from "react";
import { TodoProvider } from "./contexts";
import "./App.css";
import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";

function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (todo) => {
    setTodos((prev) => [{ id: Date.now(), ...todo }, ...prev]);
  };

  const updateTodo = (id, todo) => {
    setTodos((prev) =>
      prev.map((prevTodo) => (prevTodo.id === id ? todo : prevTodo))
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos((prev) =>
      prev.map((prevTodo) =>
        prevTodo.id === id
          ? { ...prevTodo, completed: !prevTodo.completed }
          : prevTodo
      )
    );
  };

  useEffect(() => {
    const todos = JSON.parse(localStorage.getItem("todos"));
    if (todos && todos.length > 0) {
      setTodos(todos);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <TodoProvider
      value={{ todos, addTodo, updateTodo, deleteTodo, toggleComplete }}
    >
      <div className="bg-white min-h-screen py-10 px-4 text-black">
        <div className="max-w-2xl mx-auto bg-gray-100 shadow-lg rounded-xl p-6 border border-gray-300">
          <h1 className="text-3xl font-bold text-center mb-6 text-black">
            Todo Manager
          </h1>

          <div className="mb-6">
            <TodoForm />
          </div>

          <div className="space-y-3">
            {todos.length > 0 ? (
              todos.map((todo) => (
                <div
                  key={todo.id}
                  className="hover:shadow-md transition-shadow duration-200 rounded-md"
                >
                  <TodoItem todo={todo} />
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500">
                No todos yet. Add one above!
              </p>
            )}
          </div>
        </div>
        <footer className="mt-8 text-center text-gray-600 text-sm">
          Made by{"   "}
          <a
            href="https://github.com/somenjeet01"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:underline"
          >
            ♥ @somenjeet_01
          </a>
        </footer>
      </div>
    </TodoProvider>
  );
}

export default App;
