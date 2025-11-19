import { createSlice } from "@reduxjs/toolkit";

let nextId = 3;

const subServicesSlice = createSlice({
  name: "subServices",
  initialState: [
    { id: 1, serviceId: 1, name: "Parcel Sorting", department: "Warehouse" },
    { id: 2, serviceId: 2, name: "Inbound Scanning", department: "Inbound" },
  ],
  reducers: {
    addSubService: (state, action) => {
      state.push({ id: nextId++, ...action.payload });
    },
    editSubService: (state, action) => {
      const idx = state.findIndex(s => s.id === action.payload.id);
      if (idx !== -1) state[idx] = action.payload;
    },
    removeSubService: (state, action) => state.filter(s => s.id !== action.payload),
  },
});

export const { addSubService, editSubService, removeSubService } = subServicesSlice.actions;
export default subServicesSlice.reducer;
