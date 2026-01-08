import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    userInfo: {
        name: '',
        email: '',
        martialStatus: '',
        spouse: ''

    },
    doseOne: "pending",
    doseTwo: "pending",
    doseThree: "pending",
    isSubmitted: false,
};


const userInfoSlice = createSlice({
    name: "userSlice",
    initialState,
    reducers: {
        setUser: (state, action) => {
            console.log("action.payload in slice:", action.payload);
            const {key, value} = action.payload;
            if(key === "isSubmitted") {
                state.isSubmitted = value;
                return;
            }
            state.userInfo[key] = value;
        },
        setDoseOneStatus: (state, action) => {
            state.doseOne = action.payload;
        },
        setDoseTwoStatus: (state, action) => {
            state.doseTwo = action.payload;
        },
        setDoseThreeStatus: (state, action) => {
            state.doseThree = action.payload;
        }
    }
});


export const { setUser, setDoseOneStatus, setDoseTwoStatus, setDoseThreeStatus } = userInfoSlice.actions;

export default userInfoSlice.reducer;