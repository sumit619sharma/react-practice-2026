import { createSlice } from "@reduxjs/toolkit";



const initialState = {
  items: [],
  totalPrice: 0,
  itemsCount: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
    reducers: {
    addItem: (state, action) => {
        console.log("Adding item:", action.payload);
        const item = state.items.find((i) => i.id === action.payload.id);
        if (!item) {
            state.items.push({...action.payload, qty: 1});
        } else {
            item.qty += 1;
        }
        state.itemsCount = state.items.length;
        state.totalPrice += action.payload.price;

    },
}})



export const { addItem } = cartSlice.actions;

export default cartSlice.reducer;