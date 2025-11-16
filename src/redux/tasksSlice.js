import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchTasks = createAsyncThunk("tasks/fetch", async () => {
  const res = await axios.get("http://localhost:5000/tasks");
  return res.data;
});

export const addTaskAPI = createAsyncThunk("tasks/add", async (task) => {
  const res = await axios.post("http://localhost:5000/tasks", task);
  return res.data;
});

export const updateTaskAPI = createAsyncThunk(
  "tasks/update",
  async ({ id, data }) => {
    const res = await axios.put(`http://localhost:5000/tasks/${id}`, data);
    return res.data;
  }
);

export const deleteTaskAPI = createAsyncThunk("tasks/delete", async (id) => {
  await axios.delete(`http://localhost:5000/tasks/${id}`);
  return id;
});

const slice = createSlice({
  name: "tasks",
  initialState: { data: [], loading: false, error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchTasks.pending, (s) => {
      s.loading = true;
    })
      .addCase(fetchTasks.fulfilled, (s, a) => {
        s.loading = false;
        s.data = a.payload;
      })
      .addCase(fetchTasks.rejected, (s, a) => {
        s.loading = false;
        s.error = a.error.message;
      })
      .addCase(addTaskAPI.fulfilled, (s, a) => {
        s.data.push(a.payload);
      })
      .addCase(updateTaskAPI.fulfilled, (s, a) => {
        s.data = s.data.map((t) => (t.id === a.payload.id ? a.payload : t));
      })
      .addCase(deleteTaskAPI.fulfilled, (s, a) => {
        s.data = s.data.filter((t) => t.id !== a.payload);
      });
  },
});

export default slice.reducer;
