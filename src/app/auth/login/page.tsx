'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {
  Container, Card, CardContent, Typography, TextField,
  Button, Box, Alert, Link as MuiLink,
} from '@mui/material';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { loginUser, selectAuthLoading, selectAuthError, selectIsAuthenticated, clearError } from '@/store/slices/authSlice';
import { LoginCredentials } from '@/types/auth';

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const loading = useAppSelector(selectAuthLoading);
  const error = useAppSelector(selectAuthError);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  const { register, handleSubmit, formState: { errors } } = useForm<LoginCredentials>();

  useEffect(() => {
    if (isAuthenticated) router.push('/dashboard');
  }, [isAuthenticated, router]);

  useEffect(() => {
    return () => { dispatch(clearError()); };
  }, [dispatch]);

  const onSubmit = async (data: LoginCredentials) => {
    await dispatch(loginUser(data));
  };

  return (
    <Container maxWidth="xs" sx={{ py: 10 }}>
      <Card>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h5" fontWeight={700} mb={0.5}>Sign in</Typography>
          <Typography variant="body2" color="text.secondary" mb={3}>
            Welcome back to TalentForge AI
          </Typography>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <TextField
              label="Email"
              type="email"
              fullWidth
              margin="normal"
              {...register('email', { required: 'Email is required' })}
              error={Boolean(errors.email)}
              helperText={errors.email?.message}
            />
            <TextField
              label="Password"
              type="password"
              fullWidth
              margin="normal"
              {...register('password', { required: 'Password is required' })}
              error={Boolean(errors.password)}
              helperText={errors.password?.message}
            />
            <Button
              type="submit"
              variant="contained"
              fullWidth
              size="large"
              sx={{ mt: 3 }}
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </Button>
          </Box>

          <Typography variant="body2" textAlign="center" mt={2}>
            No account?{' '}
            <MuiLink component={Link} href="/auth/register">Create one</MuiLink>
          </Typography>

          <Typography variant="caption" color="text.secondary" display="block" textAlign="center" mt={2}>
            Demo: alex@example.com / any password
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
}
