import React, { Fragment, useEffect, useState } from "react";
import axios from "axios";
import EditTodo from "./EditTodo";

function ListToDo() {
    const [todos, setTodos] = useState([]);
    const [status, setStatus] = useState("loading");
    const [error, setError] = useState("");

    async function getTodos() {
        setStatus("loading");
        try {
            const response = await axios.get("http://localhost:5000/todos");
            setTodos(response.data);
            setStatus("ready");
        } catch (requestError) {
            setError(requestError.response?.data?.error?.message || "Unable to load todos.");
            setStatus("error");
        }
    }

    async function toggleTodo(todo) {
        try {
            const response = await axios.patch(`http://localhost:5000/todos/${todo.todo_id}`, { completed: !todo.completed });
            setTodos((current) => current.map((item) => item.todo_id === todo.todo_id ? response.data : item));
        } catch (requestError) {
            setError(requestError.response?.data?.error?.message || "Unable to update todo.");
            setStatus("error");
        }
    }

    async function deleteToDo(id) {
        try {
            await axios.delete(`http://localhost:5000/todos/${id}`);
            setTodos((current) => current.filter((todo) => todo.todo_id !== id));
        } catch (requestError) {
            setError(requestError.response?.data?.error?.message || "Unable to delete todo.");
            setStatus("error");
        }
    }

    useEffect(() => {
        getTodos();
    }, []);

    return (
        <Fragment>
            <h1 className="mt-5">List of Todos:</h1>
            {status === "loading" && <p role="status">Loading todos…</p>}
            {status === "error" && <p role="alert">{error}</p>}
            {status === "ready" && todos.length === 0 && <p role="status">No todos yet. Add one above.</p>}
            {status === "ready" && todos.length > 0 && (
                <table className="table mt-5" style={{ backgroundColor: "#eeeee4" }}>
                    <thead>
                        <tr><th>Description</th><th>Complete</th><th>Edit</th><th>Delete</th></tr>
                    </thead>
                    <tbody>
                        {todos.map((todo) => (
                            <tr key={todo.todo_id}>
                                <td style={{ textDecoration: todo.completed ? "line-through" : "none" }}>{todo.item}</td>
                                <td><input type="checkbox" aria-label={`Complete ${todo.item}`} checked={Boolean(todo.completed)} onChange={() => toggleTodo(todo)} /></td>
                                <td><EditTodo todo={todo} /></td>
                                <td><button className="btn btn-danger" onClick={() => deleteToDo(todo.todo_id)}>Delete</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </Fragment>
    );
}

export default ListToDo;
