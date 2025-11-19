import { configureStore } from "@reduxjs/toolkit";
import servicesReducer from "./servicesSlice";
import subServicesReducer from "./subServicesSlice";
import jobsReducer from "./jobsSlice";
import tasksReducer from "./tasksSlice";

const store = configureStore({
  reducer: {
    services: servicesReducer,
    subServices: subServicesReducer,
    jobs: jobsReducer,
    tasks: tasksReducer,
  },
});

export default store;
