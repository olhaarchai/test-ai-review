'use client';

import { Box, Container, Typography, Stepper, Step, StepLabel, StepContent } from '@mui/material';

const steps = [
  {
    label: 'Post Your Project',
    description: 'Describe your project, define roles, and list required skills. Takes less than 5 minutes.',
  },
  {
    label: 'AI Matches Developers',
    description:
      'Our engine scores every developer in the pool by skill fit, past project history, and availability. Top candidates are notified.',
  },
  {
    label: 'Candidates Apply & Compete',
    description:
      'Matched developers apply with one click. First to accept a slot gets the position — others remain in queue.',
  },
  {
    label: 'Coding Test Sent Automatically',
    description:
      'Accepted candidates receive a custom AI-generated test tailored to the project context and required skills.',
  },
  {
    label: 'AI Reviews & Auto-Hires',
    description:
      'Submissions are analyzed by AI. If the candidate passes the quality bar, they are hired instantly and added to the team.',
  },
];

export function HowItWorksSection() {
  return (
    <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'white' }}>
      <Container maxWidth="md">
        <Typography variant="h3" textAlign="center" mb={6}>
          How it works
        </Typography>
        <Stepper orientation="vertical" activeStep={-1}>
          {steps.map((step) => (
            <Step key={step.label} expanded>
              <StepLabel>
                <Typography variant="h6">{step.label}</Typography>
              </StepLabel>
              <StepContent>
                <Typography color="text.secondary">{step.description}</Typography>
              </StepContent>
            </Step>
          ))}
        </Stepper>
      </Container>
    </Box>
  );
}
