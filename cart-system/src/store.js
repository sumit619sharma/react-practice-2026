import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./redux/cartSlice";

export const store = configureStore({
  reducer: {
    // Add your reducers here
    "cart": cartReducer,
  },
});