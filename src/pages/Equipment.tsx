import { useEffect, useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { Plus, Pencil, Trash2, Tractor } from "lucide-react";

const Equipment = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState({ name: "", type: "", model: "", tank_volume_liters: "", nozzle_type: "", last_calibration_date: "", notes: "" });

  const fetchItems = async () => {
    if (!user) return;
    const { data } = await supabase.from("equipment").select("*").eq("user_id", user.id).order("name");
    setItems(data || []);
    setLoading(false);
  };

  useEffect(() => { fetchItems(); }, [user]);

  const resetForm = () => {
    setForm({ name: "", type: "", model: "", tank_volume_liters: "", nozzle_type: "", last_calibration_date: "", notes: "" });
    setEditing(null);
  };

  const openEdit = (item: any) => {
    setEditing(item);
    setForm({
      name: item.name,
      type: item.type || "",
      model: item.model || "",
      tank_volume_liters: item.tank_volume_liters?.toString() || "",
      nozzle_type: item.nozzle_type || "",
      last_calibration_date: item.last_calibration_date || "",
      notes: item.notes || "",
    });
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!user || !form.name.trim()) return;

    const data = {
      name: form.name.trim(),
      type: form.type || null,
      model: form.model || null,
      tank_volume_liters: form.tank_volume_liters ? parseFloat(form.tank_volume_liters) : null,
      nozzle_type: form.nozzle_type || null,
      last_calibration_date: form.last_calibration_date || null,
      notes: form.notes || null,
    };

    if (editing) {
      const { error } = await supabase.from("equipment").update(data).eq("id", editing.id);
      if (error) { toast({ title: "Fel", description: error.message, variant: "destructive" }); return; }
      toast({ title: "Uppdaterad!" });
    } else {
      const { error } = await supabase.from("equipment").insert({ ...data, user_id: user.id });
      if (error) { toast({ title: "Fel", description: error.message, variant: "destructive" }); return; }
      toast({ title: "Tillagd!" });
    }

    setDialogOpen(false);
    resetForm();
    fetchItems();
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("equipment").delete().eq("id", id);
    if (error) { toast({ title: "Fel", description: error.message, variant: "destructive" }); return; }
    toast({ title: "Borttagen!" });
    fetchItems();
  };

  return (
    <AppLayout>
      <div className="mb-6 md:mb-8 flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Utrustning</h1>
          <p className="text-sm text-muted-foreground">Hantera din sprututrustning</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={(o) => { setDialogOpen(o); if (!o) resetForm(); }}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-2"><Plus className="h-4 w-4" />Ny</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editing ? "Redigera utrustning" : "Ny utrustning"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Namn *</Label>
                <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="T.ex. Hardi Commander" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Typ</Label>
                  <Input value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} placeholder="T.ex. Spruta" />
                </div>
                <div className="space-y-2">
                  <Label>Modell</Label>
                  <Input value={form.model} onChange={(e) => setForm({ ...form, model: e.target.value })} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Tankvolym (liter)</Label>
                  <Input type="number" step="0.01" value={form.tank_volume_liters} onChange={(e) => setForm({ ...form, tank_volume_liters: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Munstyckstyp</Label>
                  <Input value={form.nozzle_type} onChange={(e) => setForm({ ...form, nozzle_type: e.target.value })} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Senaste kalibrering</Label>
                <Input type="date" value={form.last_calibration_date} onChange={(e) => setForm({ ...form, last_calibration_date: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Anteckningar</Label>
                <Textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
              </div>
              <Button onClick={handleSave} className="w-full">{editing ? "Uppdatera" : "Lägg till"}</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      ) : items.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Tractor className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">Ingen utrustning tillagd ännu.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <Card key={item.id}>
              <CardHeader className="flex flex-row items-start justify-between pb-2">
                <div>
                  <CardTitle className="text-lg">{item.name}</CardTitle>
                  {item.type && <p className="text-sm text-muted-foreground">{item.type}{item.model ? ` – ${item.model}` : ""}</p>}
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" onClick={() => openEdit(item)}><Pencil className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDelete(item.id)}><Trash2 className="h-4 w-4" /></Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-1 text-sm">
                {item.tank_volume_liters && <p><span className="text-muted-foreground">Tankvolym:</span> {item.tank_volume_liters} L</p>}
                {item.nozzle_type && <p><span className="text-muted-foreground">Munstycke:</span> {item.nozzle_type}</p>}
                {item.last_calibration_date && <p><span className="text-muted-foreground">Kalibrerad:</span> {item.last_calibration_date}</p>}
                {item.notes && <p className="text-muted-foreground mt-1">{item.notes}</p>}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </AppLayout>
  );
};

export default Equipment;
