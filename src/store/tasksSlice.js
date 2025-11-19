// tasksSlice.js
import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = [
  { 
    id: "t1", 
    jobId: 1, 
    title: "Assign Driver for Route 23", 
    status: "Pending", 
    createdAt: "2025-11-10", 
    priority: "High", 
    assignee: null,
    description: "Find and assign suitable driver for the new route 23 delivery"
  },
  { 
    id: "t2", 
    jobId: 1, 
    title: "Update Warehouse Inventory", 
    status: "In Progress", 
    createdAt: "2025-11-12", 
    priority: "Medium", 
    assignee: "Kiran",
    description: "Complete inventory count and update system records"
  },
  { 
    id: "t3", 
    jobId: 1, 
    title: "Confirm Delivery #9021", 
    status: "Completed", 
    createdAt: "2025-11-13", 
    priority: "Low", 
    assignee: "Salim",
    description: "Verify delivery completion and customer signature"
  },
];

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: {
      reducer(state, action) {
        state.push(action.payload);
      },
      prepare(payload) {
        return { 
          payload: { 
            id: nanoid(), 
            createdAt: new Date().toISOString().split("T")[0], 
            description: null,
            assignee: null,
            ...payload 
          } 
        };
      }
    },
    editTask: (state, action) => {
      const idx = state.findIndex(t => t.id === action.payload.id);
      if (idx !== -1) {
        state[idx] = { ...state[idx], ...action.payload };
      }
    },
    updateTaskStatus: (state, action) => {
      const { id, status } = action.payload;
      const t = state.find(x => x.id === id);
      if (t) t.status = status;
    },
    removeTask: (state, action) => state.filter(t => t.id !== action.payload),
    moveTaskInDnD: (state, action) => {
      const t = state.find(x => x.id === action.payload.id);
      if (t) t.status = action.payload.status;
    }
  }
});

export const { addTask, editTask, updateTaskStatus, removeTask, moveTaskInDnD } = tasksSlice.actions;
export default tasksSlice.reducer;