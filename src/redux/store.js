import { configureStore } from "@reduxjs/toolkit";
import projectsReducer from "./projectsSlice";
import tasksReducer from "./tasksSlice";
import teamsReducer from "./teamsSlice";
import authReducer from "./authSlice";

export const store = configureStore({
  reducer: {
    projects: projectsReducer,
    tasks: tasksReducer,
    teams: teamsReducer,
    auth: authReducer,
  },
});
