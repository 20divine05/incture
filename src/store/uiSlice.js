import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  mode: 'light',
  sidebarOpen: true,
  notifications: 3,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleMode(state) {
      state.mode = state.mode === 'light' ? 'dark' : 'light';
    },
    toggleSidebar(state) {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen(state, action) {
      state.sidebarOpen = action.payload;
    },
    markNotificationsRead(state) {
      state.notifications = 0;
    },
  },
});

export const { toggleMode, toggleSidebar, setSidebarOpen, markNotificationsRead } = uiSlice.actions;
export default uiSlice.reducer;
