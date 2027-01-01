import { useEffect, useState, useRef } from "react";
import { useApprovedProducts } from "@/contexts/ApprovedProductsContext";
import { useIsAdmin } from "@/hooks/useIsAdmin";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Upload, Search, Database, Loader2, Eye } from "lucide-react";
import * as XLSX from "xlsx";

const COLUMN_MAP: Record<string, string> = {
  "Huvudgrupp": "huvudgrupp",
  "Produktnamn": "produktnamn",
  "Registreringsnummer": "registreringsnummer",
  "Objekttyp": "objekttyp",
  "Funktion/Produkttyp": "funktion_produkttyp",
  "Företag": "foretag",
  "Ombud": "ombud",
  "Behörighetsklass": "behorighets_klass",
  "Användningsområden": "anvandningsomraden",
  "Produktkod": "produktkod",
  "Verksamma ämnen": "verksamma_amnen",
  "Ämnestyp": "amnestyp",
  "Kandidatämnen": "kandidatamnen",
  "Lågriskämne eller ämnen på bilaga I i förordning (EU) 528/2012": "lagriskami",
  "Lågriskprodukt eller förenklat förfarande": "lagriskprodukt",
  "Godkänd t.o.m.": "godkand_tom",
  "Godkännandet upphörde": "godkannandet_upphorde",
  "Får användas t.o.m.": "far_anvandas_tom",
};

const ApprovedProductsTab = () => {
  const { isAdmin } = useIsAdmin();
  const { products: cachedProducts, loading: cacheLoading, refresh } = useApprovedProducts();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [items, setItems] = useState<any[]>([]);
  const [filtered, setFiltered] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedItem, setSelectedItem] = useState<any>(null);

  // Use cached data
  useEffect(() => {
    setItems(cachedProducts);
    setFiltered(cachedProducts);
    setLoading(cacheLoading);
  }, [cachedProducts, cacheLoading]);

  const fetchItems = () => refresh();

  useEffect(() => {
    if (!search.trim()) {
      setFiltered(items);
    } else {
      const q = search.toLowerCase();
      setFiltered(
        items.filter(
          (i) =>
            i.produktnamn?.toLowerCase().includes(q) ||
            i.verksamma_amnen?.toLowerCase().includes(q) ||
            i.funktion_produkttyp?.toLowerCase().includes(q) ||
            i.foretag?.toLowerCase().includes(q) ||
            i.registreringsnummer?.toLowerCase().includes(q)
        )
      );
    }
  }, [search, items]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const data = await file.arrayBuffer();
      const workbook = XLSX.read(data);
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const rows: any[] = XLSX.utils.sheet_to_json(sheet, { defval: "" });

      if (rows.length === 0) {
        toast({ title: "Filen är tom", variant: "destructive" });
        setUploading(false);
        return;
      }

      // Map Excel columns to DB columns
      const mapped = rows.map((row) => {
        const obj: Record<string, string> = {};
        for (const [excelCol, dbCol] of Object.entries(COLUMN_MAP)) {
          const val = row[excelCol];
          obj[dbCol] = val != null && val !== "" ? String(val) : null as any;
        }
        return obj;
      });

      // Clear existing data first
      const { error: delError } = await supabase.from("approved_products").delete().neq("id", "00000000-0000-0000-0000-000000000000");
      if (delError) throw delError;

      // Insert in batches of 100
      for (let i = 0; i < mapped.length; i += 100) {
        const batch = mapped.slice(i, i + 100);
        const { error } = await supabase.from("approved_products").insert(batch);
        if (error) throw error;
      }

      toast({ title: `${mapped.length} preparat importerade!` });
      fetchItems();
    } catch (err: any) {
      toast({ title: "Importfel", description: err.message, variant: "destructive" });
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const typeColor = (t: string) => {
    if (t?.includes("Herbicid")) return "default";
    if (t?.includes("Fungicid")) return "secondary";
    if (t?.includes("Insekticid")) return "destructive";
    return "outline";
  };

  const todayFormatted = new Date().toLocaleDateString("sv-SE");

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">Uppdaterad: {todayFormatted}</p>
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="relative flex-1 w-full sm:max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Sök på produktnamn, substans, företag..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">{filtered.length} preparat</span>
          {isAdmin && (
            <>
              <input
                ref={fileInputRef}
                type="file"
                accept=".xlsx,.xls"
                onChange={handleFileUpload}
                className="hidden"
              />
              <Button
                variant="outline"
                className="gap-2"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
              >
                {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                {uploading ? "Importerar..." : "Ladda upp preparat.xlsx"}
              </Button>
            </>
          )}
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      ) : items.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Database className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">Ingen preparatdatabas laddad.</p>
            <p className="text-sm text-muted-foreground mt-1">Ladda upp en preparat.xlsx för att fylla databasen.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="rounded-md border overflow-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Produktnamn</TableHead>
                <TableHead>Reg.nr</TableHead>
                <TableHead>Typ</TableHead>
                <TableHead>Företag</TableHead>
                <TableHead>Verksamma ämnen</TableHead>
                <TableHead>Godkänd t.o.m.</TableHead>
                <TableHead className="w-10"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.produktnamn}</TableCell>
                  <TableCell>{item.registreringsnummer}</TableCell>
                  <TableCell>
                    {item.funktion_produkttyp && (
                      <Badge variant={typeColor(item.funktion_produkttyp) as any}>
                        {item.funktion_produkttyp}
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell>{item.foretag}</TableCell>
                  <TableCell className="max-w-[200px] truncate">{item.verksamma_amnen}</TableCell>
                  <TableCell>{item.godkand_tom}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon" onClick={() => setSelectedItem(item)}>
                      <Eye className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <Dialog open={!!selectedItem} onOpenChange={(o) => !o && setSelectedItem(null)}>
        <DialogContent className="max-w-lg max-h-[80vh] overflow-auto">
          <DialogHeader>
            <DialogTitle>{selectedItem?.produktnamn}</DialogTitle>
          </DialogHeader>
          {selectedItem && (
            <div className="space-y-3 text-sm">
              {[
                ["Huvudgrupp", selectedItem.huvudgrupp],
                ["Registreringsnummer", selectedItem.registreringsnummer],
                ["Objekttyp", selectedItem.objekttyp],
                ["Funktion/Produkttyp", selectedItem.funktion_produkttyp],
                ["Företag", selectedItem.foretag],
                ["Ombud", selectedItem.ombud],
                ["Behörighetsklass", selectedItem.behorighets_klass],
                ["Produktkod", selectedItem.produktkod],
                ["Verksamma ämnen", selectedItem.verksamma_amnen],
                ["Ämnestyp", selectedItem.amnestyp],
                ["Kandidatämnen", selectedItem.kandidatamnen],
                ["Lågriskämne", selectedItem.lagriskami],
                ["Lågriskprodukt", selectedItem.lagriskprodukt],
                ["Godkänd t.o.m.", selectedItem.godkand_tom],
                ["Godkännandet upphörde", selectedItem.godkannandet_upphorde],
                ["Får användas t.o.m.", selectedItem.far_anvandas_tom],
                ["Användningsområden", selectedItem.anvandningsomraden],
              ]
                .filter(([, val]) => val)
                .map(([label, val]) => (
                  <div key={label}>
                    <p className="text-muted-foreground text-xs">{label}</p>
                    <p>{val}</p>
                  </div>
                ))}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ApprovedProductsTab;
