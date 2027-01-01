import { useEffect, useState, useMemo } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useApprovedProducts } from "@/contexts/ApprovedProductsContext";
import { Search, Loader2 } from "lucide-react";

type ApprovedProduct = {
  id: string;
  produktnamn: string | null;
  registreringsnummer: string | null;
  anvandningsomraden: string | null;
};

export type SelectedProduct = {
  product_name: string;
  registration_number: string;
  anvandningsomraden: string;
};

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (products: SelectedProduct[]) => void;
}

export const ApprovedProductPickerDialog = ({ open, onOpenChange, onSave }: Props) => {
  const { products: cachedProducts, loading } = useApprovedProducts();
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const products = useMemo(() =>
    cachedProducts.map((p) => ({
      id: p.id,
      produktnamn: p.produktnamn,
      registreringsnummer: p.registreringsnummer,
      anvandningsomraden: p.anvandningsomraden,
    })) as ApprovedProduct[],
    [cachedProducts]
  );

  useEffect(() => {
    if (!open) return;
    setSelected(new Set());
    setSearch("");
  }, [open]);


  const filtered = products.filter((p) =>
    p.produktnamn?.toLowerCase().includes(search.toLowerCase())
  );

  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleSave = () => {
    const chosen = products
      .filter((p) => selected.has(p.id))
      .map((p) => ({
        product_name: p.produktnamn || "",
        registration_number: p.registreringsnummer || "",
        anvandningsomraden: p.anvandningsomraden || "",
      }));
    onSave(chosen);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Välj godkända preparat</DialogTitle>
        </DialogHeader>
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Sök preparat..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <ScrollArea className="h-[350px] border rounded-md">
          {loading ? (
            <div className="flex justify-center py-8">
              <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
            </div>
          ) : filtered.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">Inga preparat hittades</p>
          ) : (
            <div className="p-2 space-y-1">
              {filtered.map((p) => (
                <label
                  key={p.id}
                  className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-accent cursor-pointer text-sm"
                >
                  <Checkbox
                    checked={selected.has(p.id)}
                    onCheckedChange={() => toggle(p.id)}
                  />
                  <span className="truncate">{p.produktnamn}</span>
                  {p.registreringsnummer && (
                    <span className="text-muted-foreground shrink-0">({p.registreringsnummer})</span>
                  )}
                </label>
              ))}
            </div>
          )}
        </ScrollArea>
        <DialogFooter>
          <p className="text-xs text-muted-foreground mr-auto">{selected.size} valda</p>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Avbryt</Button>
          <Button onClick={handleSave} disabled={selected.size === 0}>Spara</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
