import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProjects } from "../redux/projectsSlice";
import axios from "axios";

export default function Dashboard() {
  const dispatch = useDispatch();
  const { data: projects, loading } = useSelector((s) => s.projects);

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  // small counts (for demo, fetch tasks & teams quickly)
  const [tasksCount, setTasksCount] = React.useState(0);
  const [teamsCount, setTeamsCount] = React.useState(0);

  useEffect(() => {
    axios
      .get("http://localhost:5000/tasks")
      .then((r) => setTasksCount(r.data.length));
    axios
      .get("http://localhost:5000/teams")
      .then((r) => setTeamsCount(r.data.length));
  }, []);

  const inProgress = projects.filter((p) => p.status === "In Progress").length;
  const completed = projects.filter(
    (p) => p.status === "Done" || p.status === "Completed"
  ).length;

  return (
    <div>
      <h2>Dashboard</h2>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <div style={{ display: "flex", gap: 20 }}>
          <div style={{ padding: 12, border: "1px solid #eee" }}>
            Projects: <b>{projects.length}</b>
          </div>
          <div style={{ padding: 12, border: "1px solid #eee" }}>
            In Progress: <b>{inProgress}</b>
          </div>
          <div style={{ padding: 12, border: "1px solid #eee" }}>
            Completed: <b>{completed}</b>
          </div>
          <div style={{ padding: 12, border: "1px solid #eee" }}>
            Tasks: <b>{tasksCount}</b>
          </div>
          <div style={{ padding: 12, border: "1px solid #eee" }}>
            Teams: <b>{teamsCount}</b>
          </div>
        </div>
      )}
    </div>
  );
}
