'use client';

import { useEffect } from 'react';
import { useParams } from 'next/navigation';
import {
  Container, Grid, Typography, Box, Chip, Divider,
  Card, CardContent, Alert, Button,
} from '@mui/material';
import { Business, CalendarToday } from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchProjectById, selectCurrentProject, selectProjectsLoading } from '@/store/slices/projectsSlice';
import { ProjectTeamPanel } from '@/components/projects/ProjectTeamPanel';
import { ApplyButton } from '@/components/projects/ApplyButton';
import { SkillTag } from '@/components/common/SkillTag';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { formatDate } from '@/lib/utils/formatDate';
import Link from 'next/link';

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const project = useAppSelector(selectCurrentProject);
  const loading = useAppSelector(selectProjectsLoading);

  useEffect(() => {
    dispatch(fetchProjectById(id));
  }, [dispatch, id]);

  if (loading) return <Container sx={{ py: 6 }}><LoadingSpinner /></Container>;
  if (!project) return (
    <Container sx={{ py: 6 }}>
      <Alert severity="error">Project not found. <Button component={Link} href="/projects">Back to projects</Button></Alert>
    </Container>
  );

  const openPositions = project.positions.filter((p) => p.status === 'open');

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Button component={Link} href="/projects" sx={{ mb: 3 }}>← Back to projects</Button>

      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2, flexWrap: 'wrap', gap: 1 }}>
            <Typography variant="h4">{project.title}</Typography>
            <Chip label={project.status.replace('_', ' ')} color={project.status === 'open' ? 'success' : 'warning'} sx={{ textTransform: 'capitalize' }} />
          </Box>

          <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary' }}>
              <Business fontSize="small" />
              <Typography variant="body2">{project.startupName}</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary' }}>
              <CalendarToday fontSize="small" />
              <Typography variant="body2">Posted {formatDate(project.createdAt)}</Typography>
            </Box>
          </Box>

          <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.7 }}>{project.description}</Typography>

          <Typography variant="h6" mb={1}>Tech Stack</Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4 }}>
            {project.techStack.map((t) => (
              <SkillTag key={t} label={t} size="medium" />
            ))}
          </Box>

          <Divider sx={{ mb: 3 }} />

          <Typography variant="h6" mb={2}>Open Positions</Typography>
          {openPositions.length === 0 ? (
            <Alert severity="info">All positions are currently filled.</Alert>
          ) : (
            openPositions.map((position) => (
              <Card key={position.id} sx={{ mb: 2 }}>
                <CardContent>
                  <Typography variant="h6" mb={0.5}>{position.role}</Typography>
                  <Typography variant="body2" color="text.secondary" mb={2}>{position.description}</Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
                    {position.skills.map((s) => <SkillTag key={s} label={s} />)}
                  </Box>
                  <ApplyButton projectId={project.id} position={position} />
                </CardContent>
              </Card>
            ))
          )}
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ p: 2, mb: 3 }}>
            <CardContent>
              <ProjectTeamPanel team={project.team} />
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}
