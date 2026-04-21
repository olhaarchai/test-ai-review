'use client';

import { Box, Container, Typography, Button, Stack } from '@mui/material';
import { RocketLaunch, Search } from '@mui/icons-material';
import Link from 'next/link';

export function HeroSection() {
  return (
    <Box
      sx={{
        background: 'linear-gradient(135deg, #1a237e 0%, #283593 50%, #1565c0 100%)',
        color: 'white',
        py: { xs: 10, md: 16 },
        textAlign: 'center',
      }}
    >
      <Container maxWidth="md">
        <Typography
          variant="h1"
          sx={{ fontSize: { xs: '2.2rem', md: '3.5rem' }, mb: 2, lineHeight: 1.2 }}
        >
          Find the Right Talent,{' '}
          <Box component="span" sx={{ color: 'secondary.light' }}>
            Instantly
          </Box>
        </Typography>
        <Typography variant="h5" sx={{ mb: 4, fontWeight: 400, opacity: 0.85, maxWidth: 600, mx: 'auto' }}>
          AI-powered matching connects startups with top developers. Post a project, let AI find
          your team, run automated tests, and hire — all in one flow.
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
          <Button
            component={Link}
            href="/projects"
            variant="contained"
            color="secondary"
            size="large"
            startIcon={<Search />}
            sx={{ px: 4, py: 1.5 }}
          >
            Browse Projects
          </Button>
          <Button
            component={Link}
            href="/auth/register"
            variant="outlined"
            size="large"
            startIcon={<RocketLaunch />}
            sx={{ px: 4, py: 1.5, color: 'white', borderColor: 'rgba(255,255,255,0.5)' }}
          >
            Post a Project
          </Button>
        </Stack>
      </Container>
    </Box>
  );
}
