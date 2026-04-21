'use client';

import { Box, Container, Typography, Button } from '@mui/material';
import Link from 'next/link';

export function CTASection() {
  return (
    <Box sx={{ bgcolor: 'primary.dark', color: 'white', py: { xs: 8, md: 12 }, textAlign: 'center' }}>
      <Container maxWidth="md">
        <Typography variant="h3" mb={2}>
          Ready to build your dream team?
        </Typography>
        <Typography variant="h6" mb={4} sx={{ opacity: 0.8, fontWeight: 400 }}>
          Join hundreds of AI startups hiring smarter with TalentForge AI.
        </Typography>
        <Button
          component={Link}
          href="/auth/register"
          variant="contained"
          color="secondary"
          size="large"
          sx={{ px: 6, py: 1.5 }}
        >
          Get started for free
        </Button>
      </Container>
    </Box>
  );
}
