import { Grid, Stack, Typography, Chip, Button } from '@mui/material';
import { useSelector } from 'react-redux';
import { useNavigate, useParams, Link as RouterLink } from 'react-router-dom';
import ChartCard from '../../../components/common/ChartCard';
import EmptyState from '../../../components/common/EmptyState';
import KpiCard from '../../../components/common/KpiCard';
import PageHeader from '../../../components/common/PageHeader';
import StatusChip from '../../../components/common/StatusChip';
import { formatDateTime } from '../../../utils/enterpriseFormatters';

export default function VendorDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const record = useSelector((state) => state.vendors.items.find((entry) => entry.id === id));

  if (!record) {
    return <EmptyState title="Vendor not found" description="The selected vendor record could not be located." actionLabel="Back to vendors" onAction={() => navigate('/vendors')} />;
  }

  const cards = [
    { label: 'Risk Score', value: record.riskScore, tone: record.riskScore > 50 ? 'error' : record.riskScore > 25 ? 'warning' : 'success', delta: 'Lower is better' },
    { label: 'Category', value: record.category, tone: 'primary', delta: record.status },
    { label: 'Documents', value: record.documents.length, tone: 'secondary', delta: 'Attached files' },
    { label: 'Status', value: record.status, tone: record.status === 'Active' ? 'success' : 'warning', delta: 'Lifecycle state' },
  ];

  return (
    <Stack spacing={3}>
      <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'center' }} spacing={2}>
        <PageHeader title={record.name} subtitle={`${record.id} · ${record.category}`} />
        <Stack direction="row" spacing={1}>
          <Button component={RouterLink} to="/vendors" variant="outlined">Back to List</Button>
          <Button variant="contained">Update Vendor</Button>
        </Stack>
      </Stack>

      <Grid container spacing={2.5}>
        {cards.map((card) => (
          <Grid item xs={12} sm={6} lg={3} key={card.label}>
            <KpiCard {...card} />
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={2.5}>
        <Grid item xs={12} lg={6}>
          <ChartCard title="Vendor Profile" subtitle="Contacts and operational details">
            <Stack spacing={1.5}>
              <Typography><strong>Primary Contact:</strong> {record.contact}</Typography>
              <Typography><strong>Email:</strong> {record.email}</Typography>
              <Typography><strong>Phone:</strong> {record.phone}</Typography>
              <Typography><strong>Details:</strong> {record.details}</Typography>
              <StatusChip status={record.status} />
            </Stack>
          </ChartCard>
        </Grid>
        <Grid item xs={12} lg={6}>
          <ChartCard title="Vendor Documents" subtitle="Uploaded due diligence assets">
            <Stack direction="row" spacing={1} flexWrap="wrap">
              {record.documents.map((doc) => (
                <Chip key={doc} label={doc} variant="outlined" />
              ))}
            </Stack>
          </ChartCard>
        </Grid>
      </Grid>

      <ChartCard title="Recent Activity" subtitle="Latest vendor review events">
        <Stack spacing={1.5}>
          <Typography variant="body2" color="text.secondary">Last reviewed: {formatDateTime(new Date().toISOString())}</Typography>
          <Typography variant="body2">Vendor record is currently maintained in the enterprise governance register and linked to all procurement activity.</Typography>
        </Stack>
      </ChartCard>
    </Stack>
  );
}
