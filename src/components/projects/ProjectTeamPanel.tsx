import { Box, Typography, List, ListItem, ListItemAvatar, Avatar, ListItemText, Chip } from '@mui/material';
import Link from 'next/link';
import { TeamMember } from '@/types/project';
import { formatDate } from '@/lib/utils/formatDate';

interface ProjectTeamPanelProps {
  team: TeamMember[];
}

export function ProjectTeamPanel({ team }: ProjectTeamPanelProps) {
  if (team.length === 0) {
    return (
      <Box>
        <Typography variant="h6" mb={1}>Current Team</Typography>
        <Typography variant="body2" color="text.secondary">
          No team members yet. Be the first to join!
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h6" mb={1}>Current Team</Typography>
      <List disablePadding>
        {team.map((member) => (
          <ListItem
            key={member.developerId}
            component={Link}
            href={`/profile/${member.developerId}`}
            sx={{ px: 0, textDecoration: 'none', color: 'inherit', '&:hover': { opacity: 0.8 } }}
          >
            <ListItemAvatar>
              <Avatar sx={{ bgcolor: 'primary.main', width: 36, height: 36, fontSize: 14 }}>
                {member.developerName[0]}
              </Avatar>
            </ListItemAvatar>
            <ListItemText
              primary={member.developerName}
              secondary={`Since ${formatDate(member.joinedAt)}`}
              primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }}
              secondaryTypographyProps={{ variant: 'caption' }}
            />
            <Chip label={member.role} size="small" variant="outlined" />
          </ListItem>
        ))}
      </List>
    </Box>
  );
}
