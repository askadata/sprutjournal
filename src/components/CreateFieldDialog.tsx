import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const CROPS = [
  { code: "4", label: "Höstvete" },
  { code: "7", label: "Vårkorn" },
  { code: "1", label: "Höstråg" },
  { code: "8", label: "Rågvete" },
  { code: "6", label: "Havre" },
  { code: "2", label: "Vårvete" },
  { code: "11", label: "Höstraps" },
  { code: "12", label: "Vårraps" },
  { code: "30", label: "Ärter" },
  { code: "31", label: "Åkerbönor" },
  { code: "50", label: "Vall" },
  { code: "51", label: "Slåttervall" },
  { code: "52", label: "Betesvall" },
  { code: "53", label: "Grönfoder" },
  { code: "60", label: "Potatis" },
  { code: "70", label: "Sockerbetor" },
  { code: "80", label: "Träda" },
  { code: "10", label: "Majs" },
  { code: "90", label: "Övrig areal" },
];

interface CreateFieldDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (data: { name: string; crop: string; cropCode: string; notes: string }) => void;
}

export const CreateFieldDialog = ({ open, onOpenChange, onSave }: CreateFieldDialogProps) => {
  const [name, setName] = useState("");
  const [cropCode, setCropCode] = useState("");
  const [notes, setNotes] = useState("");

  const selectedCrop = CROPS.find((c) => c.code === cropCode);

  const handleSave = () => {
    if (!name.trim()) return;
    onSave({
      name: name.trim(),
      crop: selectedCrop?.label || "",
      cropCode,
      notes,
    });
    setName("");
    setCropCode("");
    setNotes("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Nytt fält</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label htmlFor="field-name">Namn *</Label>
            <Input
              id="field-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="T.ex. Storåkern"
              autoFocus
            />
          </div>
          <div className="space-y-2">
            <Label>Gröda</Label>
            <Select value={cropCode} onValueChange={setCropCode}>
              <SelectTrigger>
                <SelectValue placeholder="Välj gröda" />
              </SelectTrigger>
              <SelectContent>
                {CROPS.map((c) => (
                  <SelectItem key={c.code} value={c.code}>
                    {c.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="field-notes">Anteckningar</Label>
            <Textarea
              id="field-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Valfria anteckningar..."
              rows={3}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Avbryt
          </Button>
          <Button onClick={handleSave} disabled={!name.trim()}>
            Spara fält
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
