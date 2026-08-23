import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  Briefcase,
  UserCircle,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import type { RoleName } from "@campusos/shared-types";
import { useAuth } from "../auth/AuthContext";

/**
 * Sidebar
 * -------
 * Fixed left, collapses to a hamburger + slide-over below `md` (design
 * system rule 7). Menu items are filtered by the logged-in user's roles —
 * add new items to MENU_ITEMS below; each module owner appends their own
 * entry with the roles allowed to see it.
 */
interface MenuItem {
  label: string;
  icon: LucideIcon;
  href: string;
  /** Roles allowed to see this item. Omit to show to everyone logged in. */
  roles?: RoleName[];
}

const MENU_ITEMS: MenuItem[] = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { label: "Admissions", icon: Users, href: "/admissions", roles: ["ADMIN", "RECRUITER"] },
  { label: "Academics", icon: GraduationCap, href: "/academics", roles: ["ADMIN", "FACULTY", "STUDENT"] },
  { label: "Placements", icon: Briefcase, href: "/placements", roles: ["ADMIN", "RECRUITER", "STUDENT", "ALUMNI"] },
  { label: "Profile", icon: UserCircle, href: "/profile" },
];

export function Sidebar() {
  const { user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const visibleItems = MENU_ITEMS.filter(
    (item) => !item.roles || item.roles.some((r) => user?.roles.includes(r))
  );

  const content = (
    <nav className="flex h-full w-60 flex-col gap-1 border-r border-neutral-200 bg-white p-4">
      <div className="mb-4 px-2">
        <span className="text-lg font-semibold text-neutral-900">CampusOS</span>
      </div>
      {visibleItems.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.href}
            href={item.href}
            className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
          >
            <Icon className="h-4 w-4" />
            {item.label}
          </a>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Desktop */}
      <div className="hidden md:block">{content}</div>

      {/* Mobile: hamburger trigger */}
      <button
        className="fixed left-4 top-4 z-40 rounded-md border border-neutral-200 bg-white p-2 shadow-sm md:hidden"
        onClick={() => setMobileOpen(true)}
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Mobile: slide-over */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-neutral-900/40" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 h-full">
            <div className="relative h-full">
              {content}
              <button
                className="absolute right-3 top-3 rounded-md p-1.5 hover:bg-neutral-100"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

