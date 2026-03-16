import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const badgeVariants = cva('inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium', {
  variants: {
    variant: {
      normal:   'bg-[var(--success)]/10 text-[var(--success)]',
      warning:  'bg-[var(--warning)]/10 text-[var(--warning)]',
      critical: 'bg-[var(--danger)]/10  text-[var(--danger)]',
      info:     'bg-[var(--info)]/10    text-[var(--info)]',
      brand:    'bg-[var(--brand)]/10   text-[var(--brand)]',
      muted:    'bg-[var(--surface)]    text-[var(--text-2)]',
    },
  },
  defaultVariants: { variant: 'muted' },
});

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}
function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
export { Badge, badgeVariants };
