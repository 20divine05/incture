import { createSlice } from '@reduxjs/toolkit';
import reports from '../mocks/reports.json';

const initialState = {
  reports,
  filters: {
    type: 'All',
    dateRange: '30 Days',
    department: 'All',
  },
  loading: false,
  error: null,
};

const reportSlice = createSlice({
  name: 'reports',
  initialState,
  reducers: {
    setReportType(state, action) {
      state.filters.type = action.payload;
    },
    setReportDateRange(state, action) {
      state.filters.dateRange = action.payload;
    },
    setReportDepartment(state, action) {
      state.filters.department = action.payload;
    },
    setReportLoading(state, action) {
      state.loading = action.payload;
    },
    setReportError(state, action) {
      state.error = action.payload;
    },
    clearReportError(state) {
      state.error = null;
    },
  },
});

export const {
  setReportType,
  setReportDateRange,
  setReportDepartment,
  setReportLoading,
  setReportError,
  clearReportError,
} = reportSlice.actions;
export default reportSlice.reducer;
