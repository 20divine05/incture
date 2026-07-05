import { Grid, Stack, Typography, Box, Button, Chip } from '@mui/material';
import { useSelector } from 'react-redux';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import ChartCard from '../../../components/common/ChartCard';
import PageHeader from '../../../components/common/PageHeader';
import { downloadCsv, formatDateTime } from '../../../utils/enterpriseFormatters';
import reportService from '../../../services/reportService';

export default function ReportsPage() {
  const { reports } = useSelector((state) => state.reports);

  const departmentData = reports.reduce((acc, report) => {
    const existing = acc.find((item) => item.department === report.department);
    if (existing) {
      existing.count += 1;
    } else {
      acc.push({ department: report.department, count: 1 });
    }
    return acc;
  }, []);

  const handleExport = async () => {
    const { data } = await reportService.exportReport('enterprise-report-pack');
    downloadCsv('reports-export.csv', [
      ['Export Type', 'Exported At'],
      [data.type, data.exportedAt],
    ]);
  };

  return (
    <Stack spacing={3}>
      <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'center' }} spacing={2}>
        <PageHeader title="Reporting Center" subtitle="Generate and export operational reports across the enterprise." />
        <Button variant="contained" onClick={handleExport}>Export</Button>
      </Stack>

      <Grid container spacing={2.5}>
        <Grid item xs={12} lg={7}>
          <ChartCard title="Report Mix" subtitle="Report distribution by department">
            <Box sx={{ width: '100%', height: 300 }}>
              <ResponsiveContainer>
                <BarChart data={departmentData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="department" />
                  <YAxis />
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
              <Chip label="Procurement" variant="outlined" />
              <Chip label="Vendor" variant="outlined" />
              <Chip label="Risk" variant="outlined" />
              <Chip label="Compliance" variant="outlined" />
            </Stack>
          </ChartCard>
        </Grid>
      </Grid>

      <ChartCard title="Available Reports" subtitle="Generated exports and latest refresh times">
        <Stack spacing={1.5}>
          {reports.map((report) => (
            <Box key={report.id} sx={{ p: 2, borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
              <Stack direction="row" justifyContent="space-between" spacing={2}>
                <Box>
                  <Typography fontWeight={700}>{report.title}</Typography>
                  <Typography variant="body2" color="text.secondary">{report.type} · {report.department}</Typography>
                </Box>
                <Chip label={report.format} />
              </Stack>
              <Typography variant="caption" color="text.secondary">Updated {formatDateTime(report.updatedAt)}</Typography>
            </Box>
          ))}
        </Stack>
      </ChartCard>
    </Stack>
  );
}
