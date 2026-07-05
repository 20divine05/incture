import { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Button, Chip, Grid, MenuItem, Stack, TextField, Typography } from '@mui/material';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import ChartCard from '../../../components/common/ChartCard';
import PageHeader from '../../../components/common/PageHeader';
import { downloadCsv, formatDateTime } from '../../../utils/enterpriseFormatters';
import reportService from '../../../services/reportService';
import { setReportDateRange, setReportDepartment, setReportType } from '../../../store/reportSlice';

const reportTypeOptions = ['All', 'Procurement Report', 'Vendor Report', 'Risk Report', 'Compliance Report'];
const departmentOptions = ['All', 'Finance', 'Operations', 'Risk', 'Compliance'];
const dateRangeOptions = ['All', '7 Days', '30 Days', '90 Days'];

export default function ReportsPage() {
  const dispatch = useDispatch();
  const { reports, filters } = useSelector((state) => state.reports);

  const filteredReports = useMemo(() => {
    const today = new Date();
    const daysBack = {
      '7 Days': 7,
      '30 Days': 30,
      '90 Days': 90,
    }[filters.dateRange];
    const cutoff = daysBack ? new Date(today.getTime() - daysBack * 24 * 60 * 60 * 1000) : null;

    return reports.filter((report) => {
      const matchesType = filters.type === 'All' || report.type === filters.type;
      const matchesDepartment = filters.department === 'All' || report.department === filters.department;
      const matchesDate = !cutoff || new Date(report.updatedAt) >= cutoff;
      return matchesType && matchesDepartment && matchesDate;
    });
  }, [filters.dateRange, filters.department, filters.type, reports]);

  const departmentData = useMemo(() => {
    return filteredReports.reduce((acc, report) => {
      const existing = acc.find((item) => item.department === report.department);
      if (existing) {
        existing.count += 1;
      } else {
        acc.push({ department: report.department, count: 1 });
      }
      return acc;
    }, []);
  }, [filteredReports]);

  const handleExport = async () => {
    const { data } = await reportService.exportReport('enterprise-report-pack');
    const rows = [
      ['ID', 'Type', 'Title', 'Department', 'Format', 'Updated At'],
      ...filteredReports.map((report) => [report.id, report.type, report.title, report.department, report.format, report.updatedAt]),
      [],
      ['Export Type', data.type],
      ['Exported At', data.exportedAt],
    ];
    downloadCsv('reports-export.csv', rows);
  };

  return (
    <Stack spacing={3}>
      <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'center' }} spacing={2}>
        <PageHeader title="Reporting Center" subtitle="Generate and export operational reports across the enterprise." />
        <Button variant="contained" onClick={handleExport} disabled={!filteredReports.length}>Export</Button>
      </Stack>

      <Grid container spacing={2.5}>
        <Grid item xs={12} lg={7}>
          <ChartCard title="Report Mix" subtitle="Report distribution by department">
            <Box sx={{ width: '100%', height: 300 }}>
              <ResponsiveContainer>
                <BarChart data={departmentData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="department" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#2563EB" radius={[10, 10, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </ChartCard>
        </Grid>
        <Grid item xs={12} lg={5}>
          <ChartCard title="Filters" subtitle="Available report criteria">
            <Stack spacing={1.5}>
              <TextField select label="Report Type" value={filters.type} onChange={(event) => dispatch(setReportType(event.target.value))}>
                {reportTypeOptions.map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </TextField>
              <TextField select label="Department" value={filters.department} onChange={(event) => dispatch(setReportDepartment(event.target.value))}>
                {departmentOptions.map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </TextField>
              <TextField select label="Date Range" value={filters.dateRange} onChange={(event) => dispatch(setReportDateRange(event.target.value))}>
                {dateRangeOptions.map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </TextField>
              <Stack direction="row" spacing={1} flexWrap="wrap">
                <Chip label={`${filteredReports.length} reports`} color="primary" variant="outlined" />
                <Chip label={filters.type} variant="outlined" />
                <Chip label={filters.department} variant="outlined" />
                <Chip label={filters.dateRange} variant="outlined" />
              </Stack>
            </Stack>
          </ChartCard>
        </Grid>
      </Grid>

      <ChartCard title="Available Reports" subtitle="Generated exports and latest refresh times">
        <Stack spacing={1.5}>
          {filteredReports.length ? filteredReports.map((report) => (
            <Box key={report.id} sx={{ p: 2, borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
              <Stack direction="row" justifyContent="space-between" spacing={2}>
                <Box>
                  <Typography fontWeight={700}>{report.title}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {report.type} · {report.department}
                  </Typography>
                </Box>
                <Chip label={report.format} />
              </Stack>
              <Typography variant="caption" color="text.secondary">Updated {formatDateTime(report.updatedAt)}</Typography>
            </Box>
          )) : (
            <Box sx={{ p: 3, borderRadius: 3, border: '1px dashed', borderColor: 'divider' }}>
              <Typography fontWeight={700}>No reports match the selected filters.</Typography>
              <Typography variant="body2" color="text.secondary">Try a broader department, type, or date range.</Typography>
            </Box>
          )}
        </Stack>
      </ChartCard>
    </Stack>
  );
}
