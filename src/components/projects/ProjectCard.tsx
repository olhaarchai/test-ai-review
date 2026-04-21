import { Card, CardContent, CardActions, Typography, Box, Button, Chip } from '@mui/material';
import { Business, PeopleAlt } from '@mui/icons-material';
import Link from 'next/link';
import { Project } from '@/types/project';
import { SkillTag } from '@/components/common/SkillTag';

interface ProjectCardProps {
  project: Project;
}

const statusColors: Record<Project['status'], 'success' | 'warning' | 'default'> = {
  open: 'success',
  in_progress: 'warning',
  completed: 'default',
};

export function ProjectCard({ project }: ProjectCardProps) {
  const openPositions = project.positions.filter((p) => p.status === 'open').length;

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
          <Typography variant="h6" gutterBottom sx={{ lineHeight: 1.3 }}>
            {project.title}
          </Typography>
          <Chip
            label={project.status.replace('_', ' ')}
            size="small"
            color={statusColors[project.status]}
            sx={{ ml: 1, textTransform: 'capitalize', flexShrink: 0 }}
          />
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1.5, color: 'text.secondary' }}>
          <Business fontSize="small" />
          <Typography variant="body2">{project.startupName}</Typography>
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {project.description}
        </Typography>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
          {project.requiredSkills.slice(0, 5).map((skill) => (
            <SkillTag key={skill} label={skill} />
          ))}
          {project.requiredSkills.length > 5 && (
            <SkillTag label={`+${project.requiredSkills.length - 5}`} />
          )}
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary' }}>
          <PeopleAlt fontSize="small" />
          <Typography variant="body2">
            {openPositions} open position{openPositions !== 1 ? 's' : ''}
          </Typography>
        </Box>
      </CardContent>

      <CardActions sx={{ px: 2, pb: 2 }}>
        <Button component={Link} href={`/projects/${project.id}`} variant="outlined" size="small" fullWidth>
          View Details
        </Button>
      </CardActions>
    </Card>
  );
}
