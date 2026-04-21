'use client';

import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import {
  Container, Card, CardContent, Typography, TextField, Button,
  Box, Alert, Link as MuiLink, ToggleButtonGroup, ToggleButton,
  Autocomplete,
} from '@mui/material';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { registerUser, selectAuthLoading, selectAuthError, selectIsAuthenticated, clearError } from '@/store/slices/authSlice';
import { RegisterData } from '@/types/auth';

const ALL_SKILLS = [
  'TypeScript', 'JavaScript', 'React', 'Next.js', 'Node.js',
  'Python', 'Go', 'PostgreSQL', 'MongoDB', 'Redis',
  'AWS', 'Docker', 'Kubernetes', 'FastAPI', 'GraphQL',
  'PyTorch', 'LangChain', 'Machine Learning', 'D3.js', 'Redux',
];

export default function RegisterPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const loading = useAppSelector(selectAuthLoading);
  const error = useAppSelector(selectAuthError);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  const { register, handleSubmit, control, watch, formState: { errors } } = useForm<RegisterData>({
    defaultValues: { role: 'developer', skills: [] },
  });
  const role = watch('role');

  useEffect(() => {
    if (isAuthenticated) router.push('/dashboard');
  }, [isAuthenticated, router]);

  useEffect(() => {
    return () => { dispatch(clearError()); };
  }, [dispatch]);

  const onSubmit = async (data: RegisterData) => {
    await dispatch(registerUser(data));
  };

  return (
    <Container maxWidth="xs" sx={{ py: 8 }}>
      <Card>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h5" fontWeight={700} mb={0.5}>Create account</Typography>
          <Typography variant="body2" color="text.secondary" mb={3}>
            Join TalentForge AI
          </Typography>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <TextField
              label="Full name"
              fullWidth
              margin="normal"
              {...register('name', { required: 'Name is required' })}
              error={Boolean(errors.name)}
              helperText={errors.name?.message}
            />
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
              {...register('password', { required: 'Password required', minLength: { value: 8, message: 'Min 8 chars' } })}
              error={Boolean(errors.password)}
              helperText={errors.password?.message}
            />

            <Typography variant="body2" mt={2} mb={1}>I am a:</Typography>
            <Controller
              name="role"
              control={control}
              render={({ field }) => (
                <ToggleButtonGroup
                  value={field.value}
                  exclusive
                  onChange={(_, v) => v && field.onChange(v)}
                  fullWidth
                  size="small"
                  sx={{ mb: 2 }}
                >
                  <ToggleButton value="developer">Developer</ToggleButton>
                  <ToggleButton value="startup">Startup</ToggleButton>
                </ToggleButtonGroup>
              )}
            />

            {role === 'developer' && (
              <Controller
                name="skills"
                control={control}
                render={({ field }) => (
                  <Autocomplete
                    multiple
                    options={ALL_SKILLS}
                    value={field.value}
                    onChange={(_, v) => field.onChange(v)}
                    renderInput={(params) => (
                      <TextField {...params} label="Your skills" placeholder="Add skills" margin="normal" />
                    )}
                  />
                )}
              />
            )}

            <Button
              type="submit"
              variant="contained"
              fullWidth
              size="large"
              sx={{ mt: 3 }}
              disabled={loading}
            >
              {loading ? 'Creating account...' : 'Create account'}
            </Button>
          </Box>

          <Typography variant="body2" textAlign="center" mt={2}>
            Already have an account?{' '}
            <MuiLink component={Link} href="/auth/login">Sign in</MuiLink>
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
}
