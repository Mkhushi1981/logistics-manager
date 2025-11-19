import { createSlice } from "@reduxjs/toolkit";

const initialState = JSON.parse(localStorage.getItem("jobs")) || [];

const jobsSlice = createSlice({
  name: "jobs",
  initialState,
  reducers: {
    addJob: (state, action) => {
      const newJob = {
        id: Date.now(),
        ...action.payload,
      };
      state.push(newJob);
      localStorage.setItem("jobs", JSON.stringify(state));
    },

    editJob: (state, action) => {
      const index = state.findIndex(j => j.id === action.payload.id);
      if (index !== -1) {
        state[index] = { ...state[index], ...action.payload };
        localStorage.setItem("jobs", JSON.stringify(state));
      }
    },

    removeJob: (state, action) => {
      const updated = state.filter(j => j.id !== action.payload);
      localStorage.setItem("jobs", JSON.stringify(updated));
      return updated; // important
    }
  }
});

export const { addJob, editJob, removeJob } = jobsSlice.actions;
export default jobsSlice.reducer;
