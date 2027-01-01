import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";
import { BookOpen, Tractor, FlaskConical, Map, LayoutDashboard, LogOut, Sprout, FileText, Settings, UserCog } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AdminWelcomeEditor } from "@/components/AdminWelcomeEditor";

import { useIsAdmin } from "@/hooks/useIsAdmin";

const navItems = [
  { to: "/", label: "Fält", icon: Map },
  { to: "/overview", label: "Översikt", icon: LayoutDashboard },
  { to: "/journal", label: "Sprutjournal", icon: BookOpen },
  { to: "/equipment", label: "Utrustning", icon: Tractor },
  { to: "/products", label: "Preparat", icon: FlaskConical },
  { to: "/reports", label: "Rapporter", icon: FileText },
];

export const AppSidebar = () => {
  const { signOut } = useAuth();
  const location = useLocation();
  const [showWelcomeEditor, setShowWelcomeEditor] = useState(false);
  const { isAdmin } = useIsAdmin();

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-full w-64 flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border">
      <div className="flex items-center gap-3 px-6 py-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
          <Sprout className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-lg font-bold font-sans">Sprutjournal</h1>
          <p className="text-xs text-sidebar-foreground/60">Digital växtskyddsjournal</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              )
            }
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-sidebar-border p-3 space-y-1">
        <NavLink
          to="/account"
          className={({ isActive }) =>
            cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              isActive
                ? "bg-sidebar-accent text-sidebar-accent-foreground"
                : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
            )
          }
        >
          <UserCog className="h-4 w-4" />
          Mitt konto
        </NavLink>
        {isAdmin && (
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
            onClick={() => setShowWelcomeEditor(true)}
          >
            <Settings className="h-4 w-4" />
            Redigera välkomsttext
          </Button>
        )}
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
          onClick={signOut}
        >
          <LogOut className="h-4 w-4" />
          Logga ut
        </Button>
      </div>

      {isAdmin && (
        <AdminWelcomeEditor open={showWelcomeEditor} onOpenChange={setShowWelcomeEditor} />
      )}
    </aside>
  );
};
