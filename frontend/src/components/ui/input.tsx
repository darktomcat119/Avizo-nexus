import { forwardRef } from 'react';
import { cn } from '../../lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(({ className, label, error, icon, rightIcon, id, ...props }, ref) => (
  <div className="flex flex-col gap-1.5">
    {label && <label htmlFor={id} className="text-xs font-medium text-[var(--text-2)]">{label}</label>}
    <div className="relative group">
      {icon && (
        <div className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-3)] group-focus-within:text-[var(--brand)] transition-colors">
          {icon}
        </div>
      )}
      <input
        ref={ref} id={id}
        className={cn(
          'h-11 w-full rounded-xl text-sm text-[var(--text)]',
          'bg-[var(--bg-2)] border border-[var(--border)]',
          'outline-none placeholder:text-[var(--text-3)]',
          'focus:border-[var(--brand)] focus:ring-1 focus:ring-[var(--brand)]/40 transition-all duration-200',
          icon ? 'pl-11 pr-3' : 'px-3.5',
          rightIcon && !icon ? 'pr-11' : rightIcon ? 'pr-11' : '',
          error && 'border-[var(--danger)] focus:ring-[var(--danger)]/40',
          className,
        )}
        {...props}
      />
      {rightIcon && (
        <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--text-3)] hover:text-[var(--text-2)] transition-colors">
          {rightIcon}
        </div>
      )}
    </div>
    {error && <p className="text-xs text-[var(--danger)]">{error}</p>}
  </div>
));
Input.displayName = 'Input';
export { Input };
