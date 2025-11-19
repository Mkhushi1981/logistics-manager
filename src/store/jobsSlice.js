import { createSlice } from "@reduxjs/toolkit";

let nextId = 2;

const jobsSlice = createSlice({
  name: "jobs",
  initialState: [
    { id: 1, subServiceId: 1, title: "Route 23 Delivery", driver: "Arun", status: "Active", createdAt: "2025-11-10" },
  ],
  reducers: {
    addJob: (state, action) => state.push({ id: nextId++, ...action.payload }),
    editJob: (state, action) => {
      const idx = state.findIndex(j => j.id === action.payload.id);
      if (idx !== -1) state[idx] = action.payload;
    },
    removeJob: (state, action) => state.filter(j => j.id !== action.payload),
  },
});

export const { addJob, editJob, removeJob } = jobsSlice.actions;
export default jobsSlice.reducer;
