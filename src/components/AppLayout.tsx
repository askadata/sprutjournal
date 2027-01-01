import { AppSidebar } from "./AppSidebar";
import { MobileNav } from "./MobileNav";

export const AppLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-background">
      <div className="hidden md:block">
        <AppSidebar />
      </div>
      <MobileNav />
      <main className="md:ml-64 min-h-screen flex flex-col">
        <div className="p-4 md:p-8 flex-1">{children}</div>
        <footer className="p-4 md:p-8 pt-0 text-center text-xs text-muted-foreground">
          Made by UF
        </footer>
      </main>
    </div>
  );
};
