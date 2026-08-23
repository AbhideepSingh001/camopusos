# CampusOS — UI Design System

**This document must be shared with every module owner before they build a single screen.** Consistency here is what makes the final product look like one cohesive Fortune 500 product instead of 5 stitched-together student projects.

## 1. Design Philosophy
Clean, minimal, data-dense but not cluttered. Think **Linear, Notion, or Stripe Dashboard** — not Bootstrap-default, not neon gradients, not excessive shadows/rounded corners everywhere.

## 2. Color Tokens (Tailwind config)

```js
colors: {
  primary: {
    50: '#eef2ff', 100: '#e0e7ff', 500: '#4f46e5', 600: '#4338ca', 700: '#3730a3'
  },
  neutral: {
    50: '#fafafa', 100: '#f4f4f5', 200: '#e4e4e7', 400: '#a1a1aa',
    600: '#52525b', 800: '#27272a', 900: '#18181b'
  },
  success: { 500: '#22c55e', 100: '#dcfce7' },
  warning: { 500: '#f59e0b', 100: '#fef3c7' },
  danger:  { 500: '#ef4444', 100: '#fee2e2' },
}
```

- Primary actions: `primary-600`
- Backgrounds: `neutral-50` (page), white (cards)
- Text: `neutral-900` (headings), `neutral-600` (body)
- Status badges: success/warning/danger with their `-100` background + `-500` text/border for a soft look

## 3. Typography
- Font: **Inter** (Google Fonts, free) for everything — headings and body
- Scale: `text-xs` (12px) → `text-sm` (14px, default body) → `text-base` (16px) → `text-lg` (18px) → `text-xl`/`text-2xl` for headings
- Headings: `font-semibold`, body: `font-normal`
- Never use more than 2 font weights on one screen

## 4. Spacing & Layout
- Base spacing unit: 4px (Tailwind default)
- Page padding: `p-6` or `p-8`
- Card padding: `p-4` or `p-6`
- Consistent gap between sections: `gap-6`
- Max content width for forms: `max-w-2xl`

## 5. Core Components (built by Foundation, reused everywhere)
- **Button**: primary (filled), secondary (outline), ghost, destructive — all with consistent height (`h-10`), rounded (`rounded-md`)
- **Card**: white bg, `border border-neutral-200`, `rounded-lg`, subtle shadow (`shadow-sm`) — never heavy drop shadows
- **Table**: striped rows optional, sticky header, sortable column indicators, pagination footer
- **Modal**: centered, backdrop blur, `rounded-lg`, max-width based on content
- **Badge**: pill-shaped, used for status (stage names, roles, attendance status)
- **Toast**: bottom-right, auto-dismiss, success/error/info variants
- **Sidebar**: fixed left, role-aware menu items, collapsible on mobile
- **EmptyState**: icon + message + optional CTA button — used whenever a list/table has no data
- **LoadingSkeleton**: gray pulse blocks matching the shape of the content being loaded — never a plain spinner for full-page loads

## 6. Non-Negotiable Rules for All Module Owners
1. **Never hardcode colors** — always use Tailwind theme tokens
2. **Never build a new Button/Card/Modal/Table component** — import from `shared/components`
3. Every list/table view needs 3 states handled: loading (skeleton), empty (EmptyState), error (inline error message with retry button)
4. Every destructive action (delete, reject) needs a confirmation modal
5. All forms use the same validation error style: red text below field, red border on field
6. Charts (Recharts) use the color tokens above — primary for main data, neutral for secondary/grid lines
7. Mobile responsiveness: sidebar collapses to a hamburger menu below `md` breakpoint; tables become horizontally scrollable, not squished

## 7. Icons
Use **lucide-react** (free, consistent, matches the Linear/Notion aesthetic) — do not mix icon libraries across modules.

## 8. Accessibility Baseline
- All interactive elements keyboard-navigable
- Color contrast: body text must pass WCAG AA against its background
- Form inputs have associated `<label>` elements, not just placeholder text
