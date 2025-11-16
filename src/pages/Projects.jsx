import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProjects,
  addProjectAPI,
  updateProjectAPI,
  deleteProjectAPI,
} from "../redux/projectsSlice";
import { useForm } from "react-hook-form";
import axios from "axios";

const boxStyle = {
  border: "1.5px solid #ddd",
  borderRadius: "10px",
  padding: "18px",
  background: "#fafbfc",
  boxShadow: "0px 2px 6px rgba(0,0,0,0.04)",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  border: "1.5px solid #bbb",
  background: "#fff",
};

const thtdStyle = {
  border: "1px solid #ccc",
  padding: "10px",
  textAlign: "left",
};

const inputStyle = {
  border: "1px solid #bbb",
  borderRadius: "6px",
  padding: "7px",
  width: "100%",
  background: "#f6f6f9",
};

export default function Projects() {
  const dispatch = useDispatch();
  const { data: projects, loading } = useSelector((s) => s.projects);
  const [editing, setEditing] = useState(null);
  const [teams, setTeams] = useState([]);
  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  useEffect(() => {
    axios.get("http://localhost:5000/teams").then((r) => setTeams(r.data));
  }, []);

  const onSubmit = (form) => {
    if (editing) {
      dispatch(
        updateProjectAPI({ id: editing.id, data: { ...editing, ...form } })
      );
      setEditing(null);
    } else {
      dispatch(addProjectAPI({ ...form }));
    }
    reset();
  };

  const startEdit = (p) => {
    setEditing(p);
    reset(p);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete project?")) dispatch(deleteProjectAPI(id));
  };

  return (
    <div>
      <h2 style={{ marginBottom: 20 }}>Projects</h2>
      <div style={{ display: "flex", gap: 30 }}>
        <div style={{ flex: 1, ...boxStyle }}>
          <h3 style={{ marginBottom: 12 }}>
            {editing ? "Edit Project" : "Add Project"}
          </h3>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div>
              <input
                style={inputStyle}
                {...register("name")}
                placeholder="Project name"
                required
              />
            </div>
            <div style={{ marginTop: 10 }}>
              <select
                style={inputStyle}
                {...register("status")}
                defaultValue="Pending"
              >
                <option>Pending</option>
                <option>In Progress</option>
                <option>Done</option>
              </select>
            </div>
            <div style={{ marginTop: 10 }}>
              <input style={inputStyle} type="date" {...register("deadline")} />
            </div>
            <div style={{ marginTop: 10 }}>
              <select style={inputStyle} {...register("teamId")}>
                <option value="">-- Select team --</option>
                {teams.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
            <div style={{ marginTop: 10 }}>
              <textarea
                style={inputStyle}
                {...register("description")}
                placeholder="description"
              />
            </div>
            <button
              style={{
                marginTop: 12,
                padding: "8px 24px",
                borderRadius: "5px",
                border: "1px solid #aaa",
                background: "#3867d6",
                color: "#fff",
                cursor: "pointer",
              }}
              type="submit"
            >
              {editing ? "Save" : "Add"}
            </button>
            {editing && (
              <button
                style={{
                  marginLeft: 10,
                  padding: "8px 20px",
                  borderRadius: "5px",
                  border: "1px solid #aaa",
                  background: "#d83232",
                  color: "#fff",
                  cursor: "pointer",
                }}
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

        <div style={{ flex: 2, ...boxStyle }}>
          <h3 style={{ marginBottom: 14 }}>Project List</h3>
          {loading ? (
            <div>Loading...</div>
          ) : (
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th style={thtdStyle}>Name</th>
                  <th style={thtdStyle}>Status</th>
                  <th style={thtdStyle}>Deadline</th>
                  <th style={thtdStyle}>Team</th>
                  <th style={thtdStyle}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((p) => (
                  <tr key={p.id}>
                    <td style={thtdStyle}>{p.name}</td>
                    <td style={thtdStyle}>{p.status}</td>
                    <td style={thtdStyle}>{p.deadline}</td>
                    <td style={thtdStyle}>
                      {teams.find((t) => t.id === p.teamId)?.name || "-"}
                    </td>
                    <td style={thtdStyle}>
                      <button
                        style={{
                          padding: "5px 18px",
                          marginRight: 6,
                          borderRadius: "4px",
                          border: "1px solid #aaa",
                          background: "#fff8e1",
                          cursor: "pointer",
                        }}
                        onClick={() => startEdit(p)}
                      >
                        Edit
                      </button>
                      <button
                        style={{
                          padding: "5px 18px",
                          borderRadius: "4px",
                          border: "1px solid #aaa",
                          background: "#ffe5e5",
                          color: "#d8000c",
                          cursor: "pointer",
                        }}
                        onClick={() => handleDelete(p.id)}
                      >
                        Delete
                      </button>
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
