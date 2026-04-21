'use client';

import { Box, Container, Typography, Grid, Card, CardContent } from '@mui/material';
import { AutoAwesome, Speed, History } from '@mui/icons-material';

const features = [
  {
    icon: <AutoAwesome sx={{ fontSize: 40, color: 'secondary.main' }} />,
    title: 'AI Skill Matching',
    description:
      'Our semantic matching engine goes beyond keywords — it understands skill relationships and ranks candidates by project fit score.',
  },
  {
    icon: <Speed sx={{ fontSize: 40, color: 'secondary.main' }} />,
    title: 'Instant Hiring Pipeline',
    description:
      'Automated coding tests, AI-reviewed submissions, and instant hire decisions. No back-and-forth, no scheduling pain.',
  },
  {
    icon: <History sx={{ fontSize: 40, color: 'secondary.main' }} />,
    title: 'Full Team History',
    description:
      'Track every developer who joined and left. Transparent history builds trust and helps future hiring be smarter.',
  },
];

export function FeaturesSection() {
  return (
    <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <Typography variant="h3" textAlign="center" mb={2}>
          Everything you need to build a great team
        </Typography>
        <Typography variant="body1" textAlign="center" color="text.secondary" mb={6} maxWidth={500} mx="auto">
          From first match to hired developer — TalentForge AI handles the entire pipeline.
        </Typography>
        <Grid container spacing={3}>
          {features.map((f) => (
            <Grid item xs={12} md={4} key={f.title}>
              <Card sx={{ height: '100%', p: 1 }}>
                <CardContent>
                  <Box mb={2}>{f.icon}</Box>
                  <Typography variant="h6" mb={1}>
                    {f.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {f.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
