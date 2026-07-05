import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  passwordResetEmail: '',
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess(state, action) {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
    },
    logout(state) {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.passwordResetEmail = '';
    },
    setPasswordResetEmail(state, action) {
      state.passwordResetEmail = action.payload;
    },
  },
});

export const { loginSuccess, logout, setPasswordResetEmail } = authSlice.actions;
export default authSlice.reducer;
