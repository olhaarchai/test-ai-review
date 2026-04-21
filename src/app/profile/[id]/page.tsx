'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import {
  Container, Grid, Card, CardContent, Typography, Box,
  Avatar, Alert, Button, Divider,
} from '@mui/material';
import {
  Timeline, TimelineItem, TimelineSeparator, TimelineConnector,
  TimelineContent, TimelineDot,
} from '@mui/lab';
import { GitHub, LinkedIn } from '@mui/icons-material';
import Link from 'next/link';
import { Developer } from '@/types/developer';
import { SkillTag } from '@/components/common/SkillTag';
import { AvailabilityBadge } from '@/components/profile/AvailabilityBadge';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { formatDate, daysBetween, formatDuration } from '@/lib/utils/formatDate';

export default function ProfilePage() {
  const { id } = useParams<{ id: string }>();
  const [developer, setDeveloper] = useState<Developer | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/profile/${id}`)
      .then((r) => r.json())
      .then((data: Developer) => {
        setDeveloper(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Developer not found');
        setLoading(false);
      });
  }, [id]);

  if (loading) return <Container sx={{ py: 6 }}><LoadingSpinner /></Container>;
  if (error || !developer) return (
    <Container sx={{ py: 6 }}>
      <Alert severity="error">
        {error ?? 'Not found'}{' '}
        <Button component={Link} href="/projects">Browse projects</Button>
      </Alert>
    </Container>
  );

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Button component={Link} href="/projects" sx={{ mb: 3 }}>← Back</Button>
      <Grid container spacing={4}>
        <Grid item xs={12} md={4}>
          <Card sx={{ p: 2 }}>
            <CardContent>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
                <Avatar sx={{ width: 80, height: 80, bgcolor: 'primary.main', fontSize: 32, mb: 2 }}>
                  {developer.name[0]}
                </Avatar>
                <Typography variant="h5" fontWeight={700}>{developer.name}</Typography>
                <Box mt={1}><AvailabilityBadge status={developer.availability} /></Box>
              </Box>

              <Typography variant="body2" color="text.secondary" mb={2}>{developer.bio}</Typography>

              <Divider sx={{ my: 2 }} />

              <Typography variant="subtitle2" mb={1}>Skills</Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
                {developer.skills.map((s) => <SkillTag key={s} label={s} />)}
              </Box>

              <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                {developer.githubUrl && (
                  <Button component="a" href={developer.githubUrl} target="_blank" startIcon={<GitHub />} size="small">
                    GitHub
                  </Button>
                )}
                {developer.linkedinUrl && (
                  <Button component="a" href={developer.linkedinUrl} target="_blank" startIcon={<LinkedIn />} size="small">
                    LinkedIn
                  </Button>
                )}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={8}>
          <Typography variant="h5" mb={3}>Project History</Typography>
          {developer.projectHistory.length === 0 ? (
            <Alert severity="info">No project history yet.</Alert>
          ) : (
            <Timeline position="left">
              {developer.projectHistory.map((item, idx) => (
                <TimelineItem key={idx}>
                  <TimelineSeparator>
                    <TimelineDot color={item.current ? 'primary' : 'grey'} />
                    {idx < developer.projectHistory.length - 1 && <TimelineConnector />}
                  </TimelineSeparator>
                  <TimelineContent>
                    <Typography variant="subtitle1" fontWeight={600}>{item.projectTitle}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {item.startupName} · {item.role}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {formatDate(item.joinedAt)} — {item.leftAt ? formatDate(item.leftAt) : 'Present'}
                      {' '}({formatDuration(daysBetween(item.joinedAt, item.leftAt))})
                    </Typography>
                  </TimelineContent>
                </TimelineItem>
              ))}
            </Timeline>
          )}
        </Grid>
      </Grid>
    </Container>
  );
}
