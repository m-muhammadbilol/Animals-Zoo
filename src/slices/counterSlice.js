import { createSlice } from "@reduxjs/toolkit";
import { animals } from "../data/AnimalData";
const initialState = {
  animals: animals,
};

export const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment: (state, action) => {
      state.animals = state.animals.filter((el) => {
        return el.id !== action.payload;
      });
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload;
    },
  },
});

export const { increment, decrement, incrementByAmount } = counterSlice.actions;

export default counterSlice.reducer;
