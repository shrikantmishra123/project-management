import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchTasks,
  addTaskAPI,
  updateTaskAPI,
  deleteTaskAPI,
} from "../redux/tasksSlice";
import { useForm } from "react-hook-form";
import axios from "axios";

export default function Tasks() {
  const dispatch = useDispatch();
  const { data: tasks, loading } = useSelector((s) => s.tasks);
  const { register, handleSubmit, reset } = useForm();
  const [projects, setProjects] = useState([]);
  const [editing, setEditing] = useState(null);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);
  useEffect(() => {
    axios
      .get("http://localhost:5000/projects")
      .then((r) => setProjects(r.data));
  }, []);

  const onSubmit = (form) => {
    if (editing) {
      dispatch(
        updateTaskAPI({ id: editing.id, data: { ...editing, ...form } })
      );
      setEditing(null);
    } else {
      dispatch(addTaskAPI(form));
    }
    reset();
  };

  const startEdit = (t) => {
    setEditing(t);
    reset(t);
  };
  const handleDelete = (id) => {
    if (window.confirm("Delete task?")) dispatch(deleteTaskAPI(id));
  };

  const filtered =
    filter === "All" ? tasks : tasks.filter((t) => t.status === filter);

  return (
    <div>
      <h2>Tasks</h2>
      <div style={{ display: "flex", gap: 20 }}>
        <div style={{ flex: 1 }}>
          <h3>{editing ? "Edit Task" : "Add Task"}</h3>
          <form onSubmit={handleSubmit(onSubmit)}>
            <input {...register("title")} placeholder="Task title" required />
            <br />
            <select {...register("status")} defaultValue="Pending">
              <option>Pending</option>
              <option>In Progress</option>
              <option>Done</option>
            </select>
            <br />
            <select {...register("projectId")} required>
              <option value="">--Project--</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
            <br />
            <input {...register("assignedTo")} placeholder="Assigned To" />
            <br />
            <button type="submit">{editing ? "Save" : "Add"}</button>
            {editing && (
              <button
                type="button"
                onClick={() => {
                  setEditing(null);
                  reset();
                }}
              >
                Cancel
              </button>
            )}
          </form>
        </div>
        <div style={{ flex: 2 }}>
          <div>
            Filter:
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option>All</option>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Done</option>
            </select>
          </div>
          {loading ? (
            "Loading..."
          ) : (
            <table border="1" width="100%">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Status</th>
                  <th>Project</th>
                  <th>AssignedTo</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((t) => (
                  <tr key={t.id}>
                    <td>{t.title}</td>
                    <td>{t.status}</td>
                    <td>
                      {projects.find((p) => p.id === t.projectId)?.name || "-"}
                    </td>
                    <td>{t.assignedTo}</td>
                    <td>
                      <button onClick={() => startEdit(t)}>Edit</button>
                      <button onClick={() => handleDelete(t.id)}>Del</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
