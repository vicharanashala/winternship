import { useReducer, useState } from "react";

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

type State = {
  todos: Todo[];
};

type Action =
  | { type: "ADD_TODO"; payload: string }
  | { type: "DELETE_TODO"; payload: number }
  | { type: "TOGGLE_TODO"; payload: number }
  | { type: "EDIT_TODO"; payload: { id: number; text: string } }
  | { type: "CLEAR_ALL" };

const initialState: State = { todos: [] };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "ADD_TODO":
      return {
        ...state,
        todos: [
          ...state.todos,
          { id: Date.now(), text: action.payload, completed: false },
        ],
      };
    case "DELETE_TODO":
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload),
      };
    case "TOGGLE_TODO":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload
            ? {
                ...todo,
                completed: !todo.completed,
              }
            : todo,
        ),
      };

    case "EDIT_TODO":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload.id
            ? {
                ...todo,
                text: action.payload.text,
              }
            : todo,
        ),
      };

    case "CLEAR_ALL":
      return {
        ...state,
        todos: [],
      };

    default:
      return state;
  }
}

const ToDoApp = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [input, setInput] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");
  //   console.log("state", state);

  function handleAdd() {
    if (!input.trim()) return;
    dispatch({ type: "ADD_TODO", payload: input });
    setInput("");
  }

  function handleEditSave(id: number) {
    if (editText.trim()) {
      dispatch({ type: "EDIT_TODO", payload: { id, text: editText } });
    }
    setEditText("");
    setEditingId(null);
  }

  function handleEditKeydown(e: React.KeyboardEvent, id: number) {
    if (e.key === "Enter") handleEditSave(id);
    if (e.key === "Escape") {
      setEditingId(null);
      setEditText("");
    }
  }

  function handleEditStart(todo: Todo) {
    setEditText(todo.text);
    setEditingId(todo.id);
  }

  return (
    <div>
      <h2> To Do App</h2>
      <input
        placeholder="Enter todo"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <div style={{ display: "flex", gap: "20px" }}>
        <button onClick={handleAdd}>Add Todo</button>
        <button onClick={() => dispatch({ type: "CLEAR_ALL" })}>
          Clear All Todos
        </button>
      </div>
      {state.todos.map((todo) => (
        <div key={todo.id}>
          {editingId === todo.id ? (
            <>
              <input
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyDown={(e) => handleEditKeydown(e, todo.id)}
                autoFocus
              />
              <button onClick={() => handleEditSave(todo.id)}>Save Todo</button>
            </>
          ) : (
            <>
              <span
                style={{
                  textDecoration: todo.completed ? "line-through" : "none",
                }}
              >
                {todo.text}
              </span>
              <button
                onClick={() =>
                  dispatch({ type: "TOGGLE_TODO", payload: todo.id })
                }
              >
                {todo.completed ? "Undo" : "Done"}
              </button>
              <button onClick={() => handleEditStart(todo)}>Edit Todo</button>
            </>
          )}

          <button
            onClick={() => dispatch({ type: "DELETE_TODO", payload: todo.id })}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default ToDoApp;
