import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchTeams,
  addTeamAPI,
  updateTeamAPI,
  deleteTeamAPI,
} from "../redux/teamsSlice";
import { useForm } from "react-hook-form";

export default function Teams() {
  const dispatch = useDispatch();
  const { data: teams, loading } = useSelector((s) => s.teams);
  const { register, handleSubmit, reset } = useForm();
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    dispatch(fetchTeams());
  }, [dispatch]);

  const onSubmit = (form) => {
    if (editing) {
      dispatch(updateTeamAPI({ id: editing.id, data: form }));
      setEditing(null);
    } else {
      dispatch(addTeamAPI(form));
    }
    reset();
  };

  const startEdit = (t) => {
    setEditing(t);
    reset({ ...t, members: t.members.join(", ") });
  };
  const handleDelete = (id) => {
    if (window.confirm("Delete team?")) dispatch(deleteTeamAPI(id));
  };

  return (
    <div>
      <h2>Teams</h2>
      <div style={{ display: "flex", gap: 20 }}>
        <div style={{ flex: 1 }}>
          <h3>{editing ? "Edit" : "Add"} Team</h3>
          <form onSubmit={handleSubmit(onSubmit)}>
            <input {...register("name")} placeholder="Team name" required />
            <br />
            <textarea
              {...register("members")}
              placeholder="Members comma separated"
            />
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
          {loading ? (
            "Loading..."
          ) : (
            <table border="1" width="100%">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Members</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {teams.map((t) => (
                  <tr key={t.id}>
                    <td>{t.name}</td>
                    <td>{t.members.join(", ")}</td>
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
