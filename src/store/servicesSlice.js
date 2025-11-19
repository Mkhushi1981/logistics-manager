import { createSlice } from "@reduxjs/toolkit";

let nextId = 3;

const servicesSlice = createSlice({
  name: "services",
  initialState: [
    { id: 1, name: "Line Haul", desc: "Long distance freight movement" },
    { id: 2, name: "Last Mile Delivery", desc: "Doorstep delivery" },
  ],
  reducers: {
    addService: (state, action) => {
      state.push({ id: nextId++, ...action.payload });
    },
    editService: (state, action) => {
      const idx = state.findIndex(s => s.id === action.payload.id);
      if (idx !== -1) state[idx] = action.payload;
    },
    removeService: (state, action) => state.filter(s => s.id !== action.payload),
  },
});

export const { addService, editService, removeService } = servicesSlice.actions;
export default servicesSlice.reducer;
