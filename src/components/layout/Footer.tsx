import { Box, Container, Typography, Link as MuiLink } from '@mui/material';
import { AutoAwesome } from '@mui/icons-material';

export function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: 'primary.dark', color: 'white', py: 4, mt: 'auto' }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <AutoAwesome sx={{ color: 'secondary.main' }} />
            <Typography variant="h6" fontWeight={800}>
              TalentForge AI
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)' }}>
            AI-powered talent matching for tech projects
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.4)' }}>
            © {new Date().getFullYear()} TalentForge AI
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
