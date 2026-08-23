import { Bell, LogOut } from "lucide-react";
import { useAuth } from "../auth/AuthContext";
import { Badge } from "./Badge";

/**
 * Navbar
 * ------
 * Top bar shown inside AppShell — current user's name + role badge,
 * notification bell, logout. Sits to the right of the Sidebar.
 */
export function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="flex h-14 items-center justify-between border-b border-neutral-200 bg-white px-6">
      <div />
      <div className="flex items-center gap-4">
        <button className="rounded-md p-2 text-neutral-600 hover:bg-neutral-100" aria-label="Notifications">
          <Bell className="h-4 w-4" />
        </button>
        {user && (
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-neutral-900">
              {user.firstName} {user.lastName}
            </span>
            <Badge variant="primary">{user.roles[0]}</Badge>
          </div>
        )}
        <button
          className="rounded-md p-2 text-neutral-600 hover:bg-neutral-100"
          onClick={logout}
          aria-label="Log out"
        >
          <LogOut className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
}