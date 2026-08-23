import { cn } from "../lib/cn";

/**
 * LoadingSkeleton
 * ---------------
 * Gray pulse block shaped like the content it replaces — never a spinner
 * for full-page/list loads (design system rule 5).
 *
 * Usage:
 *   <LoadingSkeleton className="h-4 w-32" />          // a text line
 *   <LoadingSkeleton className="h-10 w-10 rounded-full" /> // an avatar
 *
 * For table rows, compose several inside a row — see TableSkeleton below.
 */
export function LoadingSkeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-md bg-neutral-200", className)} />;
}

/** Convenience preset: skeleton rows shaped like a data table while it loads */
export function TableSkeleton({ rows = 5, columns = 4 }: { rows?: number; columns?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, r) => (
        <div key={r} className="flex gap-4">
          {Array.from({ length: columns }).map((_, c) => (
            <LoadingSkeleton key={c} className="h-4 flex-1" />
          ))}
        </div>
      ))}
    </div>
  );
}