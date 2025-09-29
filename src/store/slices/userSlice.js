import { createSlice } from '@reduxjs/toolkit';

const userSlice = createSlice({
  name: 'user',
  initialState: {
    id: 'demo-user',
    name: 'Midnight Coder',
    pronouns: 'they/them',
    bio: 'Building at midnight. Seller of sleek gear.',
    saved: [], // product ids
    orders: [],
  },
  reducers: {
    saveItem(state, action) {
      if (!state.saved.includes(action.payload)) state.saved.push(action.payload);
    },
    removeSaved(state, action) {
      state.saved = state.saved.filter(id => id !== action.payload);
    },
    addOrder(state, action) {
      state.orders.push(action.payload);
    },
    updateProfile(state, action) {
      Object.assign(state, action.payload);
    }
  }
});

export const { saveItem, removeSaved, addOrder, updateProfile } = userSlice.actions;
export default userSlice.reducer;


