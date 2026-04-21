'use client';

import { useEffect } from 'react';
import { Container, Typography, Grid, Box, Alert } from '@mui/material';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchProjects, selectFilteredProjects, selectProjectsLoading } from '@/store/slices/projectsSlice';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { ProjectFilters } from '@/components/projects/ProjectFilters';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';

export default function ProjectsPage() {
  const dispatch = useAppDispatch();
  const projects = useAppSelector(selectFilteredProjects);
  const loading = useAppSelector(selectProjectsLoading);

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h4" mb={1}>
        Open Projects
      </Typography>
      <Typography variant="body1" color="text.secondary" mb={4}>
        Find AI and tech projects looking for talented developers.
      </Typography>

      <ProjectFilters />

      {loading && <LoadingSpinner message="Loading projects..." />}

      {!loading && projects.length === 0 && (
        <Alert severity="info">No projects match your filters. Try adjusting your search.</Alert>
      )}

      {!loading && (
        <Grid container spacing={3}>
          {projects.map((project) => (
            <Grid item xs={12} sm={6} lg={4} key={project.id}>
              <ProjectCard project={project} />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}
