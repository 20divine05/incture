import { createSlice } from '@reduxjs/toolkit';
import vendors from '../mocks/vendors.json';

const initialState = {
  items: vendors,
  selectedId: null,
  filters: {
    search: '',
    status: 'All',
    category: 'All',
  },
  loading: false,
  error: null,
};

const vendorSlice = createSlice({
  name: 'vendors',
  initialState,
  reducers: {
    setVendorSearch(state, action) {
      state.filters.search = action.payload;
    },
    setVendorStatus(state, action) {
      state.filters.status = action.payload;
    },
    setVendorCategory(state, action) {
      state.filters.category = action.payload;
    },
    setSelectedVendor(state, action) {
      state.selectedId = action.payload;
    },
    setVendorLoading(state, action) {
      state.loading = action.payload;
    },
    setVendorError(state, action) {
      state.error = action.payload;
    },
    clearVendorError(state) {
      state.error = null;
    },
  },
});

export const {
  setVendorSearch,
  setVendorStatus,
  setVendorCategory,
  setSelectedVendor,
  setVendorLoading,
  setVendorError,
  clearVendorError,
} = vendorSlice.actions;
export default vendorSlice.reducer;
