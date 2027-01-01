import { useEffect, useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { BookOpen, Map, Plus, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const currentYear = new Date().getFullYear();
const yearOptions = Array.from({ length: 10 }, (_, i) => currentYear - i);

const Index = () => {
  const { user } = useAuth();
  const [selectedYear, setSelectedYear] = useState(currentYear.toString());
  const [stats, setStats] = useState({ entries: 0, fields: 0 });
  const [recentEntries, setRecentEntries] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;
    const year = parseInt(selectedYear);
    const startDate = `${year}-01-01`;
    const endDate = `${year}-12-31`;

    const fetchStats = async () => {
      const [entries, fields] = await Promise.all([
        supabase.from("journal_entries").select("id", { count: "exact", head: true }).eq("user_id", user.id).gte("treatment_date", startDate).lte("treatment_date", endDate),
        supabase.from("fields").select("id", { count: "exact", head: true }).eq("user_id", user.id),
      ]);
      setStats({ entries: entries.count || 0, fields: fields.count || 0 });
    };

    const fetchRecent = async () => {
      const { data } = await supabase
        .from("journal_entries")
        .select("*, fields(name), equipment(name)")
        .eq("user_id", user.id)
        .gte("treatment_date", startDate)
        .lte("treatment_date", endDate)
        .order("treatment_date", { ascending: false })
        .limit(5);
      setRecentEntries(data || []);
    };

    fetchStats();
    fetchRecent();
  }, [user, selectedYear]);

  const statCards = [
    { label: "Journalposter", value: stats.entries, icon: BookOpen, color: "text-primary" },
    { label: "Fält & Skiften", value: stats.fields, icon: Map, color: "text-accent" },
  ];

  return (
    <AppLayout>
      <div className="mb-6 md:mb-8 space-y-3 md:space-y-0 md:flex md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Översikt</h1>
            <p className="text-sm text-muted-foreground">Välkommen till din digitala sprutjournal</p>
          </div>
          <Select value={selectedYear} onValueChange={setSelectedYear}>
            <SelectTrigger className="w-[90px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {yearOptions.map((y) => (
                <SelectItem key={y} value={y.toString()}>{y}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Link to="/journal/new">
          <Button className="gap-2 w-full md:w-auto">
            <Plus className="h-4 w-4" />
            Ny journalpost
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {statCards.map((s) => (
          <Card key={s.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{s.label}</CardTitle>
              <s.icon className={cn("h-5 w-5", s.color)} />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{s.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Senaste behandlingar {selectedYear}</CardTitle>
        </CardHeader>
        <CardContent>
          {recentEntries.length === 0 ? (
            <p className="text-muted-foreground text-sm">
              Inga journalposter för {selectedYear}.{" "}
              <Link to="/journal/new" className="text-primary underline-offset-4 hover:underline">
                Skapa din första
              </Link>
            </p>
          ) : (
            <div className="space-y-3">
              {recentEntries.map((entry) => (
                <div
                  key={entry.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between rounded-lg border border-border p-3 gap-2 transition-colors hover:bg-muted"
                >
                  <Link to={`/journal/${entry.id}`} className="flex-1 min-w-0">
                    <p className="font-medium truncate">{entry.fields?.name || "Okänt fält"}</p>
                    <p className="text-sm text-muted-foreground truncate">{entry.purpose || "Ingen beskrivning"}</p>
                  </Link>
                  <div className="flex items-center justify-between sm:justify-end gap-3">
                    <div className="text-left sm:text-right">
                      <p className="text-sm font-medium">{entry.treatment_date}</p>
                      <p className="text-xs text-muted-foreground capitalize">{entry.status}</p>
                    </div>
                    <Link to={`/journal/new?copy=${entry.id}`} onClick={(e) => e.stopPropagation()}>
                      <Button variant="ghost" size="icon" className="h-8 w-8" title="Kopiera post">
                        <Copy className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </AppLayout>
  );
};

const cn = (...classes: string[]) => classes.filter(Boolean).join(" ");

export default Index;
