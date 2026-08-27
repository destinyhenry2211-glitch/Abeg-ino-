import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    value: 0,
};

const counterSlice = createSlice({
    name: "counter",

    initialState,

    reducer: {
        increment: (state) => {
            state.value += 1;
        },
        decrement: (state) => {
            state.value -= 1;
        },
        reset: (state) => {
            state.value =0;
        }
    }
});

export const { increment, decrement, reset} = counterSlice.action;
export default counterSlice.reducer;