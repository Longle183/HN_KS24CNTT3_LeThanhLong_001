import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./HN_KS24CNTT3_LeThanhLong_001.scss";

export function HN_KS24CNTT3_LeThanhLong_001() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "Code a todo list", completed: true },
    { id: 2, text: "Learn React Typescript", completed: false },
  ]);
  const [sortDone, setSortDone] = useState<boolean>(false);
  const [newTodo, setNewTodo] = useState<string>("");

  const handleAdd = () => {
    if (newTodo.trim()) {
      setTodos([
        ...todos,
        { id: Date.now(), text: newTodo.trim(), completed: false },
      ]);
      setNewTodo("");
    }
  };

  const handleToggle = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDelete = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleSortChange = () => {
    setSortDone(!sortDone);
  };

  const sortedTodos = sortDone
    ? [...todos].sort((a, b) =>
        a.completed === b.completed ? 0 : a.completed ? 1 : -1
      )
    : todos;

  return (
    <div className="container mt-5">
      <div className="card todo-card">
        <div className="card-body">
          <h1 className="card-title">Todo List</h1>
          <p className="card-text">Get things done, one item at a time.</p>
          <hr />
          <TodoList
            todos={sortedTodos}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
          <ToggleSort checked={sortDone} onChange={handleSortChange} />
          <AddTodo value={newTodo} onChange={setNewTodo} onAdd={handleAdd} />
        </div>
      </div>
    </div>
  );
}

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

function TodoListComponent({ todos, onToggle, onDelete }: TodoListProps) {
  return (
    <ul className="list-group mb-4">
      {todos.map((todo) => (
        <TodoItemComponent
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

function TodoItemComponent({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      <div className="form-check">
        <input
          className="form-check-input"
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <label
          className={`form-check-label ${
            todo.completed ? "text-decoration-line-through" : ""
          }`}
        >
          {todo.text}
        </label>
      </div>
      <button
        className="btn btn-sm btn-danger"
        onClick={() => onDelete(todo.id)}
      >
        <i className="bi bi-trash"></i>
      </button>
    </li>
  );
}

interface AddTodoProps {
  value: string;
  onChange: (value: string) => void;
  onAdd: () => void;
}

function AddTodoComponent({ value, onChange, onAdd }: AddTodoProps) {
  return (
    <div className="mt-4">
      <h5>Add to the todo list</h5>
      <div className="input-group">
        <input
          type="text"
          className="form-control"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Hackathon"
        />
        <button className="btn btn-primary" onClick={onAdd}>
          ADD ITEM
        </button>
      </div>
    </div>
  );
}

interface ToggleSortProps {
  checked: boolean;
  onChange: () => void;
}

function ToggleSortComponent({ checked, onChange }: ToggleSortProps) {
  return (
    <div className="form-check form-switch mt-3">
      <input
        className="form-check-input"
        type="checkbox"
        checked={checked}
        onChange={onChange}
        id="sortToggle"
      />
      <label className="form-check-label" htmlFor="sortToggle">
        Move done items at the end?
      </label>
    </div>
  );
}

const TodoList = TodoListComponent;
const TodoItem = TodoItemComponent;
const AddTodo = AddTodoComponent;
const ToggleSort = ToggleSortComponent;

export default HN_KS24CNTT3_LeThanhLong_001;
