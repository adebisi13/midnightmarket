import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    quickViewProduct: null,
    mobileMenuOpen: false,
  },
  reducers: {
    openQuickView(state, action) { state.quickViewProduct = action.payload; },
    closeQuickView(state) { state.quickViewProduct = null; },
    setMobileMenu(state, action) { state.mobileMenuOpen = action.payload; },
  }
});

export const { openQuickView, closeQuickView, setMobileMenu } = uiSlice.actions;
export default uiSlice.reducer;


