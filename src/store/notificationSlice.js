import { createSlice } from '@reduxjs/toolkit';
import notifications from '../mocks/notifications.json';

const initialState = {
  items: notifications,
  unreadCount: notifications.filter((item) => !item.read).length,
  drawerOpen: false,
};

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    toggleNotificationDrawer(state) {
      state.drawerOpen = !state.drawerOpen;
    },
    closeNotificationDrawer(state) {
      state.drawerOpen = false;
    },
    markNotificationRead(state, action) {
      const item = state.items.find((notification) => notification.id === action.payload);
      if (item && !item.read) {
        item.read = true;
        state.unreadCount = Math.max(0, state.unreadCount - 1);
      }
    },
    markAllNotificationsRead(state) {
      state.items.forEach((notification) => {
        notification.read = true;
      });
      state.unreadCount = 0;
    },
  },
});

export const {
  toggleNotificationDrawer,
  closeNotificationDrawer,
  markNotificationRead,
  markAllNotificationsRead,
} = notificationSlice.actions;
export default notificationSlice.reducer;
