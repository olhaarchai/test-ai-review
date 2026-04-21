import { Chip } from '@mui/material';
import { ApplicationStatus } from '@/types/application';

interface ApplicationStatusChipProps {
  status: ApplicationStatus;
}

const statusConfig: Record<ApplicationStatus, { label: string; color: 'default' | 'primary' | 'success' | 'error' | 'warning' | 'info' }> = {
  pending: { label: 'Pending', color: 'default' },
  accepted: { label: 'Accepted', color: 'primary' },
  rejected: { label: 'Rejected', color: 'error' },
  test_sent: { label: 'Test Sent', color: 'warning' },
  test_submitted: { label: 'Test Submitted', color: 'info' },
  hired: { label: 'Hired', color: 'success' },
};

export function ApplicationStatusChip({ status }: ApplicationStatusChipProps) {
  const config = statusConfig[status];
  return <Chip label={config.label} color={config.color} size="small" />;
}
