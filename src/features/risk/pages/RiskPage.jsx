import { Grid, Stack, Typography, Box } from '@mui/material';
import { useSelector } from 'react-redux';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell, Legend } from 'recharts';
import ChartCard from '../../../components/common/ChartCard';
import KpiCard from '../../../components/common/KpiCard';
import PageHeader from '../../../components/common/PageHeader';

const pieColors = ['#EF4444', '#F59E0B', '#2563EB'];

export default function RiskPage() {
  const { dashboard, items, matrix, heatMap } = useSelector((state) => state.risk);

  const stats = [
    { label: 'Open Risks', value: dashboard.openIncidents, tone: 'error', delta: 'Active issues' },
    { label: 'High Risk Items', value: dashboard.highRiskCount, tone: 'warning', delta: 'Critical attention' },
    { label: 'Controls At Risk', value: dashboard.controlsAtRisk, tone: 'secondary', delta: 'Needs mitigation' },
    { label: 'Avg. Risk Score', value: dashboard.averageRiskScore, tone: 'primary', delta: 'Lower is better' },
  ];

  const pieData = items.reduce((acc, item) => {
    const existing = acc.find((entry) => entry.name === item.severity);
    if (existing) {
      existing.value += 1;
    } else {
      acc.push({ name: item.severity, value: 1 });
    }
    return acc;
  }, []);

  return (
    <Stack spacing={3}>
      <PageHeader title="Risk Center" subtitle="Risk posture, heat map, and prioritization dashboard." />

      <Grid container spacing={2.5}>
        {stats.map((item) => (
          <Grid item xs={12} sm={6} lg={3} key={item.label}>
            <KpiCard {...item} />
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={2.5}>
        <Grid item xs={12} lg={7}>
          <ChartCard title="Risk Trend" subtitle="Average score movement over the last six months">
            <Box sx={{ width: '100%', height: 300 }}>
              <ResponsiveContainer>
                <LineChart data={dashboard.riskTrend}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="month" />
                  <YAxis domain={[20, 50]} />
                  <Tooltip />
                  <Line type="monotone" dataKey="score" stroke="#2563EB" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </Box>
          </ChartCard>
        </Grid>
        <Grid item xs={12} lg={5}>
          <ChartCard title="Risk Distribution" subtitle="Open risk concentration by severity">
            <Box sx={{ width: '100%', height: 300 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} innerRadius={50}>
                    {pieData.map((entry, index) => (
                      <Cell key={entry.name} fill={pieColors[index % pieColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Box>
          </ChartCard>
        </Grid>
      </Grid>

      <Grid container spacing={2.5}>
        <Grid item xs={12} lg={6}>
          <ChartCard title="Heat Map" subtitle="Department-level exposure matrix">
            <Stack spacing={1.5}>
              {heatMap.map((row) => (
                <Stack key={row.label} spacing={1}>
                  <Typography fontWeight={700}>{row.label}</Typography>
                  <Grid container spacing={1}>
                    {['critical', 'high', 'medium', 'low'].map((field) => (
                      <Grid item xs={3} key={field}>
                        <Box sx={{ p: 1.5, textAlign: 'center', borderRadius: 2, bgcolor: field === 'critical' ? 'error.dark' : field === 'high' ? 'warning.dark' : field === 'medium' ? 'primary.dark' : 'success.dark', color: 'common.white' }}>
                          {row[field]}
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                </Stack>
              ))}
            </Stack>
          </ChartCard>
        </Grid>
        <Grid item xs={12} lg={6}>
          <ChartCard title="Risk Matrix" subtitle="Prioritized scenarios">
            <Stack spacing={1.5}>
              {matrix.map((entry) => (
                <Box key={entry.label} sx={{ p: 2, borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
                  <Typography fontWeight={700}>{entry.label}</Typography>
                  <Typography variant="body2" color="text.secondary">Impact: {entry.impact} · Likelihood: {entry.likelihood}</Typography>
                </Box>
              ))}
            </Stack>
          </ChartCard>
        </Grid>
      </Grid>
    </Stack>
  );
}
