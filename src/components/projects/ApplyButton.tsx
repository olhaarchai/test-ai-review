'use client';

import { useState } from 'react';
import { Button, Alert, Snackbar } from '@mui/material';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { submitApplication } from '@/store/slices/applicationsSlice';
import { selectIsAuthenticated, selectCurrentUser } from '@/store/slices/authSlice';
import { Position } from '@/types/project';
import { useRouter } from 'next/navigation';

interface ApplyButtonProps {
  projectId: string;
  position: Position;
}

export function ApplyButton({ projectId, position }: ApplyButtonProps) {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const user = useAppSelector(selectCurrentUser);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (position.status !== 'open') {
    return null;
  }

  const handleApply = () => {
    if (!isAuthenticated) {
      router.push('/auth/login');
      return;
    }
    if (user?.role !== 'developer') return;
    setOpen(true);
  };

  const handleConfirm = async () => {
    setLoading(true);
    const result = await dispatch(submitApplication({ projectId, positionId: position.id }));
    setLoading(false);
    setOpen(false);
    if (submitApplication.fulfilled.match(result)) {
      setSuccess(true);
    } else {
      setError(result.payload as string);
    }
  };

  return (
    <>
      <Button variant="contained" onClick={handleApply} disabled={user?.role === 'startup'}>
        Apply for this position
      </Button>
      <ConfirmDialog
        open={open}
        title="Apply for position"
        description={`Apply for ${position.role}? If your skills match and you're first to be accepted, you'll receive an AI-generated coding test.`}
        confirmLabel="Apply"
        onConfirm={handleConfirm}
        onCancel={() => setOpen(false)}
        loading={loading}
      />
      <Snackbar open={success} autoHideDuration={4000} onClose={() => setSuccess(false)}>
        <Alert severity="success">Application submitted! Watch your dashboard for updates.</Alert>
      </Snackbar>
      <Snackbar open={Boolean(error)} autoHideDuration={4000} onClose={() => setError(null)}>
        <Alert severity="error">{error}</Alert>
      </Snackbar>
    </>
  );
}
