import type { Metadata } from 'next';
import { StoreProvider } from '@/store/StoreProvider';
import { ThemeRegistry } from '@/theme/ThemeRegistry';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Box } from '@mui/material';
import './globals.css';

export const metadata: Metadata = {
  title: 'TalentForge AI — AI-powered talent marketplace',
  description:
    'Find the right developers for your AI project. Automated skill matching, coding tests, and instant hiring.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <ThemeRegistry>
            <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
              <Navbar />
              <Box component="main" sx={{ flexGrow: 1 }}>
                {children}
              </Box>
              <Footer />
            </Box>
          </ThemeRegistry>
        </StoreProvider>
      </body>
    </html>
  );
}
