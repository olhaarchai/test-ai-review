import { Chip } from '@mui/material';

interface SkillTagProps {
  label: string;
  size?: 'small' | 'medium';
  variant?: 'filled' | 'outlined';
}

export function SkillTag({ label, size = 'small', variant = 'outlined' }: SkillTagProps) {
  return (
    <Chip
      label={label}
      size={size}
      variant={variant}
      sx={{
        borderColor: 'primary.main',
        color: variant === 'outlined' ? 'primary.main' : undefined,
        fontWeight: 500,
        fontSize: '0.7rem',
      }}
    />
  );
}
