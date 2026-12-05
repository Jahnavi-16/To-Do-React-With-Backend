import React, { Fragment, useState } from "react";
import axios from "axios";

function InputTodo() {
    const [item, setItem] = useState("");
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    async function onSubmitForm(event) {
        event.preventDefault();
        if (!item.trim()) {
            setError("Enter a todo before adding it.");
            return;
        }
        setSaving(true);
        setError("");
        try {
            await axios.post("http://localhost:5000/todos", { item: item.trim() });
            setItem("");
            window.location.reload();
        } catch (requestError) {
            setError(requestError.response?.data?.error?.message || "Unable to add todo.");
        } finally {
            setSaving(false);
        }
    }

    return (
        <Fragment>
            <h1 className="text-center mt-5">Todo List</h1>
            <form className="d-flex mt-5" onSubmit={onSubmitForm}>
                <label className="visually-hidden" htmlFor="todo-item">New todo</label>
                <input id="todo-item" type="text" className="form-control" style={{ backgroundColor: "#eeeee4" }} name="item" value={item} onChange={(event) => setItem(event.target.value)} />
                <button className="btn ml-2" disabled={saving} style={{ backgroundColor: "#eeeee4" }}>{saving ? "Adding…" : "Add"}</button>
            </form>
            {error && <p role="alert">{error}</p>}
        </Fragment>
    );
}

export default InputTodo;
