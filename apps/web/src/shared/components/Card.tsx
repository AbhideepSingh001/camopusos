import type { HTMLAttributes } from "react";
import { cn } from "../lib/cn";

/**
 * Card
 * ----
 * White bg, subtle border, rounded-lg, shadow-sm — never a heavier shadow.
 * CardHeader/CardContent/CardFooter are optional composition helpers.
 *
 * Usage:
 *   <Card>
 *     <CardHeader><h3 className="font-semibold">Title</h3></CardHeader>
 *     <CardContent>...</CardContent>
 *   </Card>
 */
export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("rounded-lg border border-neutral-200 bg-white shadow-sm", className)}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("border-b border-neutral-200 p-4", className)} {...props} />;
}

export function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-4", className)} {...props} />;
}

export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("border-t border-neutral-200 p-4", className)} {...props} />;
}