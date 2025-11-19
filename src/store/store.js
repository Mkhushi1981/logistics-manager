// store/store.js
import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";

import tasksReducer from "./tasksSlice";
import jobsReducer from "./jobsSlice";
import servicesReducer from "./servicesSlice";
import subServicesReducer from "./subServicesSlice";

const rootReducer = combineReducers({
  tasks: tasksReducer,
  jobs: jobsReducer,
  services: servicesReducer,
  subServices: subServicesReducer,
});

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["tasks", "jobs", "services", "subServices"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (gDM) =>
    gDM({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);
