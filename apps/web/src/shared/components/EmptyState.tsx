import type { LucideIcon } from "lucide-react";
import { Inbox } from "lucide-react";
import { Button } from "./Button";

/**
 * EmptyState
 * ----------
 * Icon + message + optional CTA — required whenever a list/table has no
 * data (design system rule 3). Also reusable for error states: pass a
 * different icon and set actionLabel to "Try again".
 *
 * Usage:
 *   <EmptyState
 *     title="No students enrolled yet"
 *     description="Students will appear here once admissions confirms them."
 *     actionLabel="Add student"
 *     onAction={() => setModalOpen(true)}
 *   />
 */
export interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ icon: Icon = Inbox, title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-neutral-200 p-12 text-center">
      <Icon className="h-10 w-10 text-neutral-400" />
      <div>
        <p className="font-semibold text-neutral-900">{title}</p>
        {description && <p className="mt-1 text-sm text-neutral-600">{description}</p>}
      </div>
      {actionLabel && onAction && (
        <Button size="sm" onClick={onAction} className="mt-2">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}