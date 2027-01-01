import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { parseWelcomeText } from "@/lib/welcomeTextParser";

interface AdminWelcomeEditorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const AdminWelcomeEditor = ({ open, onOpenChange }: AdminWelcomeEditorProps) => {
  const { toast } = useToast();
  const [text, setText] = useState("");
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!open) return;
    const load = async () => {
      setLoading(true);
      const { data } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", "welcome_text")
        .single();
      if (data?.value) setText(data.value);
      setLoading(false);
    };
    load();
  }, [open]);

  const handleSave = async () => {
    setSaving(true);
    const { error } = await supabase
      .from("site_settings")
      .update({ value: text, updated_at: new Date().toISOString() })
      .eq("key", "welcome_text");

    if (error) {
      toast({ title: "Fel", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Välkomsttext sparad!" });
    }
    setSaving(false);
  };

  const handleResetWelcome = async () => {
    // Reset all users' has_seen_welcome so they see the dialog again
    const { error } = await supabase
      .from("profiles")
      .update({ has_seen_welcome: false })
      .neq("id", "00000000-0000-0000-0000-000000000000"); // update all rows

    if (error) {
      toast({ title: "Fel", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Alla användare kommer se välkomstrutan igen!" });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Redigera välkomsttext</DialogTitle>
        </DialogHeader>

        {loading ? (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary" />
          </div>
        ) : (
          <Tabs defaultValue="edit" className="flex-1 min-h-0">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="edit">Redigera</TabsTrigger>
              <TabsTrigger value="preview">Förhandsgranska</TabsTrigger>
            </TabsList>
            <TabsContent value="edit" className="mt-2">
              <Textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={16}
                className="font-mono text-sm"
                placeholder="Skriv välkomsttext här..."
              />
              <p className="text-xs text-muted-foreground mt-2">
                Formatering: ## Rubrik, - punkt, 1. numrerad lista, **fetstil**, e-post blir automatiskt länk
              </p>
            </TabsContent>
            <TabsContent value="preview" className="mt-2">
              <div className="rounded-lg border border-border p-4 max-h-[400px] overflow-y-auto">
                <h3 className="text-lg font-semibold mb-2">Välkommen till en gratis digital sprutjournal för 2026 och framåt.</h3>
                <div
                  className="text-sm text-muted-foreground space-y-1"
                  dangerouslySetInnerHTML={{ __html: parseWelcomeText(text) }}
                />
              </div>
            </TabsContent>
          </Tabs>
        )}

        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button variant="outline" onClick={handleResetWelcome}>
            Visa rutan för alla igen
          </Button>
          <Button onClick={handleSave} disabled={saving}>
            {saving ? "Sparar..." : "Spara text"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
