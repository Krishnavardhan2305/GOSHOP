import { configureStore, combineReducers } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

import { persistStore, persistReducer } from "redux-persist";
import storageImport from "redux-persist/lib/storage/index.js";
const storage = storageImport.default || storageImport;

const persistConfig = {
  key: "root",
  storage: storage,
  whitelist: ["cart"]
};

const rootReducer = combineReducers({
  cart: cartReducer
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false
    })
});

export const persistor = persistStore(store);