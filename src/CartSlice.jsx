import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  totalQuantity: 0,
  totalAmount: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const newItem = action.payload;
      const existingItem = state.items.find((item) => item.name === newItem.name);
      
      state.totalQuantity++;
      
      if (!existingItem) {
        state.items.push({
          name: newItem.name,
          image: newItem.image,
          cost: newItem.cost,
          quantity: 1,
          totalPrice: newItem.cost,
        });
      } else {
        existingItem.quantity++;
        existingItem.totalPrice += newItem.cost;
      }
      
      state.totalAmount += newItem.cost;
    },
    removeItem: (state, action) => {
      const name = action.payload;
      const existingItem = state.items.find((item) => item.name === name);
      
      if (existingItem) {
        state.totalQuantity -= existingItem.quantity;
        state.totalAmount -= existingItem.totalPrice;
        state.items = state.items.filter((item) => item.name !== name);
      }
    },
    updateQuantity: (state, action) => {
      const { name, type } = action.payload; 
      const existingItem = state.items.find((item) => item.name === name);
      
      if (existingItem) {
        if (type === 'increase') {
          existingItem.quantity++;
          existingItem.totalPrice += existingItem.cost;
          state.totalQuantity++;
          state.totalAmount += existingItem.cost;
        } else if (type === 'decrease' && existingItem.quantity > 1) {
          existingItem.quantity--;
          existingItem.totalPrice -= existingItem.cost;
          state.totalQuantity--;
          state.totalAmount -= existingItem.cost;
        }
      }
    },
  },
});

export const { addItem, removeItem, updateQuantity } = cartSlice.actions;
export default cartSlice.reducer;
