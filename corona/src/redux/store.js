import { configureStore } from "@reduxjs/toolkit";

import userInfoReducer from "./userInfoSlice";

export const store = configureStore({
    reducer: {
        // Add your reducers here
        "user": userInfoReducer
    }
});

