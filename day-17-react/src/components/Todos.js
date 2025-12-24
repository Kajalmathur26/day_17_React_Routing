import { useEffect, useState } from "react";

const Todos = () => {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((res) => res.json())
      .then((data) => setTodos(data.slice(0, 10))) // first 10 todos
      .catch((err) => console.log(err));
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>Todos</h1>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "20px"
      }}>
        {todos.map((todo) => (
          <div key={todo.id} style={{
            border: "1px solid #ddd",
            borderRadius: "8px",
            padding: "15px",
            backgroundColor: "#fafafa",
            boxShadow: "1px 1px 5px rgba(0,0,0,0.1)"
          }}>
            <h3 style={{ fontSize: "18px", marginBottom: "10px" }}>{todo.title}</h3>
            <p>Status: {todo.completed ? "Completed ✅" : "Not Completed ❌"}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Todos;
