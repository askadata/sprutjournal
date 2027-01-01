import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";
import { BookOpen, Tractor, FlaskConical, Map, LayoutDashboard, LogOut, Sprout, Menu, X, FileText, Settings, UserCog } from "lucide-react";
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

export const MobileNav = () => {
  const [open, setOpen] = useState(false);
  const [showWelcomeEditor, setShowWelcomeEditor] = useState(false);
  const { signOut } = useAuth();
  const { isAdmin } = useIsAdmin();

  return (
    <div className="md:hidden">
      <div className="flex items-center justify-between border-b border-border bg-card px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Sprout className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-bold">Sprutjournal</span>
        </div>
        <Button variant="ghost" size="icon" onClick={() => setOpen(!open)}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {open && (
        <div className="absolute z-50 w-full border-b border-border bg-card p-3 shadow-lg">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-muted"
                )
              }
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          ))}
          <NavLink
            to="/account"
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-muted"
              )
            }
          >
            <UserCog className="h-4 w-4" />
            Mitt konto
          </NavLink>
          {isAdmin && (
            <Button
              variant="ghost"
              className="w-full justify-start gap-3 mt-2 text-muted-foreground"
              onClick={() => { setShowWelcomeEditor(true); setOpen(false); }}
            >
              <Settings className="h-4 w-4" />
              Redigera välkomsttext
            </Button>
          )}
          <Button variant="ghost" className="w-full justify-start gap-3 mt-2 text-muted-foreground" onClick={signOut}>
            <LogOut className="h-4 w-4" />
            Logga ut
          </Button>
        </div>
      )}

      {isAdmin && (
        <AdminWelcomeEditor open={showWelcomeEditor} onOpenChange={setShowWelcomeEditor} />
      )}
    </div>
  );
};
