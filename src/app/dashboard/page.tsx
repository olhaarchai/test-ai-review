'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Container, Typography, Box, Tabs, Tab,
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Alert, Button,
  Chip,
} from '@mui/material';
import Link from 'next/link';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectIsAuthenticated, selectCurrentUser } from '@/store/slices/authSlice';
import { fetchMyApplications, selectMyApplications, selectApplicationsLoading } from '@/store/slices/applicationsSlice';
import { ApplicationStatusChip } from '@/components/dashboard/ApplicationStatusChip';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { formatDate } from '@/lib/utils/formatDate';

export default function DashboardPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const user = useAppSelector(selectCurrentUser);
  const applications = useAppSelector(selectMyApplications);
  const loading = useAppSelector(selectApplicationsLoading);
  const [tab, setTab] = useState(0);

  useEffect(() => {
    if (!isAuthenticated) router.push('/auth/login');
  }, [isAuthenticated, router]);

  useEffect(() => {
    if (isAuthenticated) dispatch(fetchMyApplications());
  }, [dispatch, isAuthenticated]);

  if (!isAuthenticated) return null;

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4">Dashboard</Typography>
          <Typography variant="body1" color="text.secondary">
            Welcome back, {user?.name}
          </Typography>
        </Box>
        <Chip label={user?.role === 'startup' ? 'Startup' : 'Developer'} color="primary" variant="outlined" />
      </Box>

      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 4 }}>
        <Tabs value={tab} onChange={(_, v) => setTab(v)}>
          <Tab label="My Applications" />
          <Tab label="Browse Projects" />
        </Tabs>
      </Box>

      {tab === 0 && (
        <>
          {loading ? (
            <LoadingSpinner />
          ) : applications.length === 0 ? (
            <Alert severity="info" action={
              <Button component={Link} href="/projects" color="inherit" size="small">Browse</Button>
            }>
              You haven&apos;t applied to any projects yet.
            </Alert>
          ) : (
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Project</TableCell>
                    <TableCell>Position</TableCell>
                    <TableCell>Applied</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {applications.map((app) => (
                    <TableRow key={app.id}>
                      <TableCell>
                        <Button component={Link} href={`/projects/${app.projectId}`} size="small" sx={{ p: 0 }}>
                          {app.projectTitle}
                        </Button>
                      </TableCell>
                      <TableCell>{app.positionRole}</TableCell>
                      <TableCell>{formatDate(app.appliedAt)}</TableCell>
                      <TableCell><ApplicationStatusChip status={app.status} /></TableCell>
                      <TableCell>
                        {app.status === 'test_sent' && (
                          <Button
                            component={Link}
                            href={`/test/${app.id}`}
                            variant="outlined"
                            size="small"
                            color="warning"
                          >
                            Take Test
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </>
      )}

      {tab === 1 && (
        <Box>
          <Alert severity="info" sx={{ mb: 2 }}>
            Find projects that match your skills.{' '}
            <Button component={Link} href="/projects" size="small">Open Projects →</Button>
          </Alert>
        </Box>
      )}
    </Container>
  );
}
