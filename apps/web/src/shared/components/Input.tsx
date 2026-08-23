import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "../lib/cn";

/**
 * Input
 * -----
 * Always pair with a real <label htmlFor> — accessibility rule 8 in the
 * design system forbids placeholder-only labeling.
 *
 * Usage:
 *   <label htmlFor="email" className="text-sm font-medium text-neutral-900">Email</label>
 *   <Input id="email" type="email" error={errors.email} />
 */
export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Validation error message — shows red border + red text below field */
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, id, ...props }, ref) => {
    return (
      <div className="w-full">
        <input
          ref={ref}
          id={id}
          className={cn(
            "h-10 w-full rounded-md border bg-white px-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 disabled:cursor-not-allowed disabled:opacity-50",
            error ? "border-danger-500" : "border-neutral-200",
            className
          )}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          {...props}
        />
        {error && (
          <p id={`${id}-error`} className="mt-1 text-xs text-danger-500">
            {error}
          </p>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";