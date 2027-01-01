import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { parseWelcomeText } from "@/lib/welcomeTextParser";

export const WelcomeDialog = () => {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [welcomeHtml, setWelcomeHtml] = useState("");

  useEffect(() => {
    if (!user) return;

    const load = async () => {
      // Fetch welcome text and profile in parallel
      const [settingsRes, profileRes] = await Promise.all([
        supabase.from("site_settings").select("value").eq("key", "welcome_text").single(),
        supabase.from("profiles").select("has_seen_welcome").eq("id", user.id).single(),
      ]);

      if (settingsRes.data?.value) {
        setWelcomeHtml(parseWelcomeText(settingsRes.data.value));
      }

      if (profileRes.data && !profileRes.data.has_seen_welcome) {
        setOpen(true);
      }
      setLoading(false);
    };

    load();
  }, [user]);

  const handleDismiss = async () => {
    if (!user) return;
    await supabase.from("profiles").update({ has_seen_welcome: true }).eq("id", user.id);
    setOpen(false);
  };

  if (loading) return null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] flex flex-col">
        <DialogHeader className="flex-shrink-0">
          <DialogTitle className="text-xl">Välkommen till en gratis digital sprutjournal för 2026 och framåt.</DialogTitle>
        </DialogHeader>
        <div className="flex-1 overflow-y-auto min-h-0 py-2">
          <div
            className="text-sm text-muted-foreground space-y-1"
            dangerouslySetInnerHTML={{ __html: welcomeHtml }}
          />
        </div>
        <DialogFooter className="flex-shrink-0 pt-2">
          <Button onClick={handleDismiss} className="w-full">
            Ok, jag förstår!
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
