import { Chip } from '@mui/material';
import { AvailabilityStatus } from '@/types/developer';

interface AvailabilityBadgeProps {
  status: AvailabilityStatus;
}

const config: Record<AvailabilityStatus, { label: string; color: 'success' | 'warning' | 'info' }> = {
  available: { label: 'Available', color: 'success' },
  open_to_offers: { label: 'Open to offers', color: 'info' },
  busy: { label: 'Busy', color: 'warning' },
};

export function AvailabilityBadge({ status }: AvailabilityBadgeProps) {
  const { label, color } = config[status];
  return <Chip label={label} color={color} size="small" variant="outlined" />;
}
