'use client';

import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
} from '@mui/material';
import { AutoAwesome } from '@mui/icons-material';
import Link from 'next/link';
import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';

export function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const router = useRouter();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleMenu = (e: React.MouseEvent<HTMLElement>) => setAnchorEl(e.currentTarget);
  const handleClose = () => setAnchorEl(null);
  const handleLogout = () => {
    logout();
    handleClose();
    router.push('/');
  };

  return (
    <AppBar position="sticky" elevation={0} sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
      <Toolbar sx={{ maxWidth: 1200, width: '100%', mx: 'auto', px: 2 }}>
        <Box component={Link} href="/" sx={{ display: 'flex', alignItems: 'center', gap: 1, textDecoration: 'none', color: 'inherit', flexGrow: 0 }}>
          <AutoAwesome sx={{ color: 'secondary.main' }} />
          <Typography variant="h6" fontWeight={800}>
            TalentForge AI
          </Typography>
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Button component={Link} href="/projects" color="inherit" sx={{ fontWeight: 500 }}>
            Projects
          </Button>

          {isAuthenticated ? (
            <>
              <Button component={Link} href="/dashboard" color="inherit" sx={{ fontWeight: 500 }}>
                Dashboard
              </Button>
              <IconButton onClick={handleMenu} size="small">
                <Avatar sx={{ width: 32, height: 32, bgcolor: 'secondary.main', fontSize: 14 }}>
                  {user?.name?.[0]?.toUpperCase()}
                </Avatar>
              </IconButton>
              <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
                <MenuItem component={Link} href={`/profile/${user?.id}`} onClick={handleClose}>
                  My Profile
                </MenuItem>
                <MenuItem onClick={handleLogout}>Logout</MenuItem>
              </Menu>
            </>
          ) : (
            <>
              <Button component={Link} href="/auth/login" color="inherit">
                Sign in
              </Button>
              <Button component={Link} href="/auth/register" variant="contained" color="secondary">
                Get started
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
