import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchTeams = createAsyncThunk("teams/fetch", async () => {
  const res = await axios.get("http://localhost:5000/teams");
  return res.data;
});

export const addTeamAPI = createAsyncThunk("teams/add", async (team) => {
  team.members = team.members.split(",").map((m) => m.trim());
  const res = await axios.post("http://localhost:5000/teams", team);
  return res.data;
});

export const updateTeamAPI = createAsyncThunk(
  "teams/update",
  async ({ id, data }) => {
    data.members = data.members.split(",").map((m) => m.trim());
    const res = await axios.put(`http://localhost:5000/teams/${id}`, data);
    return res.data;
  }
);

export const deleteTeamAPI = createAsyncThunk("teams/delete", async (id) => {
  await axios.delete(`http://localhost:5000/teams/${id}`);
  return id;
});

const slice = createSlice({
  name: "teams",
  initialState: { data: [], loading: false, error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchTeams.pending, (s) => {
      s.loading = true;
    })
      .addCase(fetchTeams.fulfilled, (s, a) => {
        s.loading = false;
        s.data = a.payload;
      })
      .addCase(fetchTeams.rejected, (s, a) => {
        s.loading = false;
        s.error = a.error.message;
      })
      .addCase(addTeamAPI.fulfilled, (s, a) => {
        s.data.push(a.payload);
      })
      .addCase(updateTeamAPI.fulfilled, (s, a) => {
        s.data = s.data.map((t) => (t.id === a.payload.id ? a.payload : t));
      })
      .addCase(deleteTeamAPI.fulfilled, (s, a) => {
        s.data = s.data.filter((t) => t.id !== a.payload);
      });
  },
});

export default slice.reducer;
