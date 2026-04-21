'use client';

import { Box, TextField, Autocomplete, ToggleButtonGroup, ToggleButton } from '@mui/material';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setFilters, selectProjectFilters } from '@/store/slices/projectsSlice';

const ALL_SKILLS = [
  'TypeScript', 'JavaScript', 'React', 'Next.js', 'Vue.js',
  'Node.js', 'Python', 'Go', 'Rust', 'Java',
  'PostgreSQL', 'MongoDB', 'Redis', 'ClickHouse',
  'AWS', 'GCP', 'Docker', 'Kubernetes', 'Terraform',
  'FastAPI', 'GraphQL', 'Kafka', 'gRPC',
  'PyTorch', 'LangChain', 'OpenAI', 'Machine Learning',
  'D3.js', 'Redux', 'CI/CD',
];

export function ProjectFilters() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector(selectProjectFilters);

  return (
    <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center', mb: 4 }}>
      <TextField
        placeholder="Search projects..."
        size="small"
        value={filters.keyword}
        onChange={(e) => dispatch(setFilters({ keyword: e.target.value }))}
        sx={{ minWidth: 220 }}
      />
      <Autocomplete
        multiple
        options={ALL_SKILLS}
        value={filters.skills}
        onChange={(_, newValue) => dispatch(setFilters({ skills: newValue }))}
        renderInput={(params) => <TextField {...params} placeholder="Filter by skill" size="small" />}
        sx={{ minWidth: 280 }}
        size="small"
      />
      <ToggleButtonGroup
        value={filters.availability}
        exclusive
        onChange={(_, val) => val && dispatch(setFilters({ availability: val }))}
        size="small"
      >
        <ToggleButton value="all">All</ToggleButton>
        <ToggleButton value="open">Open</ToggleButton>
        <ToggleButton value="in_progress">In Progress</ToggleButton>
      </ToggleButtonGroup>
    </Box>
  );
}
