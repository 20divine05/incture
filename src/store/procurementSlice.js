import { createSlice } from '@reduxjs/toolkit';
import requests from '../mocks/requests.json';

const initialState = {
  items: requests,
  selectedId: null,
  filters: {
    search: '',
    status: 'All',
    priority: 'All',
  },
  sortBy: 'submittedAt',
  sortDirection: 'desc',
  loading: false,
  error: null,
};

const procurementSlice = createSlice({
  name: 'procurement',
  initialState,
  reducers: {
    setProcurementSearch(state, action) {
      state.filters.search = action.payload;
    },
    setProcurementStatus(state, action) {
      state.filters.status = action.payload;
    },
    setProcurementPriority(state, action) {
      state.filters.priority = action.payload;
    },
    setProcurementSort(state, action) {
      const { sortBy, sortDirection } = action.payload;
      state.sortBy = sortBy;
      state.sortDirection = sortDirection;
    },
    setSelectedRequest(state, action) {
      state.selectedId = action.payload;
    },
    addProcurementRequest(state, action) {
      state.items.unshift(action.payload);
    },
    addRequestComment(state, action) {
      const request = state.items.find((item) => item.id === action.payload.requestId);
      if (request) {
        request.comments.unshift(action.payload.comment);
      }
    },
    setProcurementLoading(state, action) {
      state.loading = action.payload;
    },
    setProcurementError(state, action) {
      state.error = action.payload;
    },
    clearProcurementError(state) {
      state.error = null;
    },
  },
});

export const {
  setProcurementSearch,
  setProcurementStatus,
  setProcurementPriority,
  setProcurementSort,
  setSelectedRequest,
  addProcurementRequest,
  addRequestComment,
  setProcurementLoading,
  setProcurementError,
  clearProcurementError,
} = procurementSlice.actions;
export default procurementSlice.reducer;
