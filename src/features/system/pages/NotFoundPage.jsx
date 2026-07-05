import { Box, Button, Container, Paper, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'radial-gradient(circle at top left, rgba(16, 185, 129, 0.16), transparent 30%), linear-gradient(180deg, #f8fbff 0%, #eef4ff 100%)',
      }}
    >
      <Container maxWidth="sm">
        <Paper elevation={0} sx={{ p: 5, borderRadius: 5 }}>
          <Stack spacing={2.5}>
            <Typography variant="overline" color="secondary" letterSpacing={3}>
              Page Not Found
            </Typography>
            <Typography variant="h3" fontWeight={800}>
              404
            </Typography>
            <Typography color="text.secondary">
              The route you are looking for does not exist or has been moved.
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
              <Button component={RouterLink} to="/dashboard" variant="contained">
                Go to Dashboard
              </Button>
              <Button component={RouterLink} to="/login" variant="outlined">
                Login
              </Button>
            </Stack>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}
