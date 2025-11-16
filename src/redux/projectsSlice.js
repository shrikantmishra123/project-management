import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchProjects = createAsyncThunk("projects/fetch", async () => {
  const res = await axios.get("http://localhost:5000/projects");
  return res.data;
});

export const addProjectAPI = createAsyncThunk(
  "projects/add",
  async (project) => {
    const res = await axios.post("http://localhost:5000/projects", project);
    return res.data;
  }
);

export const updateProjectAPI = createAsyncThunk(
  "projects/update",
  async ({ id, data }) => {
    const res = await axios.put(`http://localhost:5000/projects/${id}`, data);
    return res.data;
  }
);

export const deleteProjectAPI = createAsyncThunk(
  "projects/delete",
  async (id) => {
    await axios.delete(`http://localhost:5000/projects/${id}`);
    return id;
  }
);

const slice = createSlice({
  name: "projects",
  initialState: { data: [], loading: false, error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchProjects.pending, (s) => {
      s.loading = true;
    })
      .addCase(fetchProjects.fulfilled, (s, a) => {
        s.loading = false;
        s.data = a.payload;
      })
      .addCase(fetchProjects.rejected, (s, a) => {
        s.loading = false;
        s.error = a.error.message;
      })

      .addCase(addProjectAPI.fulfilled, (s, a) => {
        s.data.push(a.payload);
      })
      .addCase(updateProjectAPI.fulfilled, (s, a) => {
        s.data = s.data.map((p) => (p.id === a.payload.id ? a.payload : p));
      })
      .addCase(deleteProjectAPI.fulfilled, (s, a) => {
        s.data = s.data.filter((p) => p.id !== a.payload);
      });
  },
});

export default slice.reducer;
