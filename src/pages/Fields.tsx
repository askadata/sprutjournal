import { useEffect, useState, useRef, useCallback } from "react";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { Upload, Trash2, Layers, Plus, LocateFixed, PenTool, CheckSquare, X } from "lucide-react";
import { Link } from "react-router-dom";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-draw";
import "leaflet-draw/dist/leaflet.draw.css";
import { parseSamiXml, type ParsedField } from "@/lib/samiParser";
import { CreateFieldDialog } from "@/components/CreateFieldDialog";
import { WelcomeDialog } from "@/components/WelcomeDialog";

const CROP_COLORS: Record<string, string> = {
  "1": "#c2a00e",   // Höstråg
  "2": "#a8860e",   // Vårvete
  "3": "#bfae40",   // Höstkorn
  "4": "#d4a017",   // Höstvete
  "5": "#8b6914",   // Råg
  "6": "#e2c44d",   // Havre
  "7": "#e8b960",   // Vårkorn
  "8": "#d2b55b",   // Rågvete
  "9": "#c9a830",   // Blandsäd
  "10": "#b8952a",  // Majs
  "11": "#e6d820",  // Höstraps
  "12": "#c8e620",  // Vårraps
  "13": "#b0cc1e",  // Höstrybs
  "14": "#98b41a",  // Vårrybs
  "15": "#e0e040",  // Oljelin
  "30": "#66cc66",  // Ärter
  "31": "#44aa44",  // Åkerbönor
  "32": "#77dd77",  // Sötlupin
  "33": "#55bb55",  // Blandning baljväxter
  "50": "#8fbc8f",  // Vall
  "51": "#6b8e23",  // Slåttervall
  "52": "#556b2f",  // Betesvall
  "53": "#2e8b57",  // Grönfoder
  "54": "#3cb371",  // Frövall
  "60": "#cd853f",  // Potatis
  "61": "#a0522d",  // Stärkelsepotatis
  "70": "#ff69b4",  // Sockerbetor
  "77": "#40e0d0",  // Skyddszon
  "78": "#48d1cc",  // Skyddszon (alt)
  "80": "#f5deb3",  // Träda
  "81": "#faebd7",  // Grönträda
  "82": "#d2b48c",  // Stubbträda
  "85": "#ff8c69",  // Blommande åker/fältkant
  "86": "#ffa07a",  // Blommande insådd
  "90": "#778899",  // Övrig areal
  "91": "#b0c4de",  // Energiskog
  "92": "#a9a9a9",  // Ej odlad mark
};

/** Generate a deterministic color from a crop code string for codes not in the palette */
function hashColor(code: string): string {
  let hash = 0;
  for (let i = 0; i < code.length; i++) {
    hash = code.charCodeAt(i) + ((hash << 5) - hash);
  }
  const h = ((hash % 360) + 360) % 360;
  return `hsl(${h}, 60%, 50%)`;
}

function getColor(cropCode: string): string {
  return CROP_COLORS[cropCode] || hashColor(cropCode);
}

const Fields = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [fields, setFields] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedField, setSelectedField] = useState<any>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawnPolygon, setDrawnPolygon] = useState<[number, number][] | null>(null);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [isMultiSelect, setIsMultiSelect] = useState(false);
  const [selectedFieldIds, setSelectedFieldIds] = useState<Set<string>>(new Set());
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);
  const drawnItemsRef = useRef<L.FeatureGroup | null>(null);
  const drawHandlerRef = useRef<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchFields = async () => {
    if (!user) return;
    const { data } = await supabase
      .from("fields")
      .select("*")
      .eq("user_id", user.id)
      .order("name");
    setFields(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchFields();
  }, [user]);

  // Initialize map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [58.4, 15.6],
      zoom: 10,
      zoomControl: true,
    });

    L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      { attribution: "Tiles &copy; Esri", maxZoom: 19 }
    ).addTo(map);

    L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
      { maxZoom: 19, opacity: 0.7 }
    ).addTo(map);

    const drawnItems = new L.FeatureGroup().addTo(map);
    drawnItemsRef.current = drawnItems;

    map.on("draw:created" as any, (e: any) => {
      const layer = e.layer as L.Polygon;
      drawnItems.addLayer(layer);
      const latlngs = (layer.getLatLngs()[0] as L.LatLng[]).map(
        (ll) => [ll.lat, ll.lng] as [number, number]
      );
      setDrawnPolygon(latlngs);
      setShowCreateDialog(true);
      setIsDrawing(false);
    });

    layerGroupRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  const startDrawing = () => {
    if (!mapRef.current) return;
    setIsDrawing(true);
    setSelectedField(null);
    const handler = new (L as any).Draw.Polygon(mapRef.current, {
      shapeOptions: {
        color: "#3b82f6",
        fillColor: "#3b82f6",
        fillOpacity: 0.3,
        weight: 2,
      },
    });
    handler.enable();
    drawHandlerRef.current = handler;
  };

  const cancelDrawing = () => {
    if (drawHandlerRef.current) {
      drawHandlerRef.current.disable();
      drawHandlerRef.current = null;
    }
    if (drawnItemsRef.current) {
      drawnItemsRef.current.clearLayers();
    }
    setIsDrawing(false);
    setDrawnPolygon(null);
  };

  const handleSaveField = async (data: { name: string; crop: string; cropCode: string; notes: string }) => {
    if (!user || !drawnPolygon) return;

    // Calculate approximate area in hectares from lat/lng polygon
    const area = calculatePolygonArea(drawnPolygon);

    const { error } = await supabase.from("fields").insert({
      user_id: user.id,
      name: data.name,
      crop: data.crop || null,
      crop_code: data.cropCode || null,
      notes: data.notes || null,
      polygon_data: drawnPolygon as any,
      area_hectares: Math.round(area * 100) / 100,
    });

    if (error) {
      toast({ title: "Fel", description: error.message, variant: "destructive" });
      return;
    }

    toast({ title: "Fält skapat!" });
    setShowCreateDialog(false);
    setDrawnPolygon(null);
    if (drawnItemsRef.current) drawnItemsRef.current.clearLayers();
    fetchFields();
  };

  // Render field polygons on map
  const renderPolygons = useCallback(() => {
    if (!layerGroupRef.current || !mapRef.current) return;
    layerGroupRef.current.clearLayers();

    const allBounds: L.LatLngBounds[] = [];

    fields.forEach((field) => {
      if (!field.polygon_data || !Array.isArray(field.polygon_data)) return;

      const coords = field.polygon_data as [number, number][];
      const color = getColor(field.crop_code || "");
      const isSelected = selectedFieldIds.has(field.id);

      const polygon = L.polygon(coords, {
        color: isSelected ? "#22c55e" : color,
        fillColor: isSelected ? "#22c55e" : color,
        fillOpacity: isSelected ? 0.6 : 0.4,
        weight: isSelected ? 3 : 2,
      });

      polygon.bindTooltip(
        `<strong>${field.name}</strong><br/>${field.crop || ""}<br/>${field.area_hectares ? field.area_hectares + " ha" : ""}`,
        { sticky: true }
      );

      polygon.on("click", () => {
        if (isMultiSelect) {
          setSelectedFieldIds((prev) => {
            const next = new Set(prev);
            if (next.has(field.id)) {
              next.delete(field.id);
            } else {
              next.add(field.id);
            }
            return next;
          });
        } else {
          setSelectedField(field);
        }
      });
      polygon.addTo(layerGroupRef.current!);
      allBounds.push(polygon.getBounds());
    });

    if (allBounds.length > 0) {
      let combined = allBounds[0];
      for (let i = 1; i < allBounds.length; i++) {
        combined = combined.extend(allBounds[i]);
      }
      mapRef.current.fitBounds(combined, { padding: [40, 40] });
    }
  }, [fields, isMultiSelect, selectedFieldIds]);

  useEffect(() => {
    renderPolygons();
  }, [renderPolygons]);

  const handleImportXml = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    try {
      const reader = new FileReader();
      const text = await new Promise<string>((resolve, reject) => {
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = () => reject(reader.error);
        reader.readAsText(file, "ISO-8859-1");
      });
      const parsed = await parseSamiXml(text);

      if (parsed.length === 0) {
        toast({ title: "Inga fält hittades", description: "Kontrollera XML-filen.", variant: "destructive" });
        return;
      }

      const inserts = parsed.map((f: ParsedField) => ({
        user_id: user.id,
        name: f.name,
        crop: f.crop,
        crop_code: f.cropCode,
        area_hectares: f.areaHectares,
        polygon_data: f.polygon as any,
        block_id: f.blockId,
        notes: `Block: ${f.blockId}, Skifte: ${f.parcelId}`,
      }));

      const { error } = await supabase.from("fields").insert(inserts);
      if (error) {
        toast({ title: "Fel vid import", description: error.message, variant: "destructive" });
        return;
      }

      toast({ title: `${parsed.length} fält importerade!` });
      fetchFields();
    } catch (err: any) {
      console.error("XML import error:", err, err?.message, err?.stack);
      toast({ title: "Kunde inte läsa filen", description: err?.message || "Okänt fel", variant: "destructive" });
    }

    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("fields").delete().eq("id", id);
    if (error) {
      toast({ title: "Fel", description: error.message, variant: "destructive" });
      return;
    }
    toast({ title: "Borttagen!" });
    setSelectedField(null);
    fetchFields();
  };

  return (
    <AppLayout>
      <WelcomeDialog />
      <div className="mb-4 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Fält</h1>
            <p className="text-sm text-muted-foreground">Kartvy över dina odlingsfält</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept=".xml"
            className="hidden"
            onChange={handleImportXml}
          />
          {isDrawing ? (
            <Button variant="outline" size="sm" className="gap-2" onClick={cancelDrawing}>
              Avbryt ritning
            </Button>
          ) : (
            <Button variant="outline" size="sm" className="gap-2" onClick={startDrawing}>
              <PenTool className="h-4 w-4" />
              Rita fält
            </Button>
          )}
          {isMultiSelect ? (
            <Button variant="outline" size="sm" className="gap-2" onClick={() => { setIsMultiSelect(false); setSelectedFieldIds(new Set()); }}>
              <X className="h-4 w-4" />
              Avbryt markering
            </Button>
          ) : (
            <Button variant="outline" size="sm" className="gap-2" onClick={() => { setIsMultiSelect(true); setSelectedField(null); }}>
              <CheckSquare className="h-4 w-4" />
              Välj flera
            </Button>
          )}
          <Button
            size="sm"
            className="gap-2"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="h-4 w-4" />
            Importera XML
          </Button>
        </div>
      </div>

      {isDrawing && (
        <div className="mb-2 rounded-lg border border-primary/30 bg-primary/5 px-4 py-2 text-sm text-primary">
          Klicka på kartan för att rita fältets hörn. Klicka på första punkten för att slutföra.
        </div>
      )}

      <div className="relative isolate rounded-xl overflow-hidden border border-border">
        {loading && (
          <div className="absolute inset-0 z-[500] flex items-center justify-center bg-background/70">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
          </div>
        )}
        <div ref={mapContainerRef} className="h-[calc(100vh-16rem)] md:h-[calc(100vh-12rem)] w-full" />

        {/* Field info panel */}
        {selectedField && (
          <div className="absolute top-4 right-4 z-[500] w-72 rounded-xl bg-card border border-border shadow-lg p-4 space-y-2">
            <div className="flex items-start justify-between">
              <h3 className="font-semibold text-lg">{selectedField.name}</h3>
              <button
                onClick={() => setSelectedField(null)}
                className="text-muted-foreground hover:text-foreground text-lg leading-none"
              >
                ×
              </button>
            </div>
            {selectedField.crop && (
              <p className="text-sm">
                <span className="text-muted-foreground">Gröda:</span> {selectedField.crop}
              </p>
            )}
            {selectedField.crop_code && (
              <p className="text-sm">
                <span className="text-muted-foreground">Grödkod:</span> {selectedField.crop_code}
              </p>
            )}
            {selectedField.area_hectares && (
              <p className="text-sm">
                <span className="text-muted-foreground">Areal:</span> {selectedField.area_hectares} ha
              </p>
            )}
            {selectedField.block_id && (
              <p className="text-sm">
                <span className="text-muted-foreground">Block:</span> {selectedField.block_id}
              </p>
            )}
            {selectedField.notes && (
              <p className="text-sm text-muted-foreground">{selectedField.notes}</p>
            )}
            <Link to={`/journal/new?field=${selectedField.id}`}>
              <Button size="sm" className="w-full gap-2 mt-2">
                <Plus className="h-3 w-3" />
                Ny journalpost
              </Button>
            </Link>
            <Button
              variant="destructive"
              size="sm"
              className="w-full gap-2"
              onClick={() => handleDelete(selectedField.id)}
            >
              <Trash2 className="h-3 w-3" />
              Ta bort fält
            </Button>
          </div>
        )}

        {/* My location button */}
        <div className="absolute top-20 left-2.5 z-[500]">
          <button
            onClick={() => {
              if (!mapRef.current) return;
              navigator.geolocation.getCurrentPosition(
                (pos) => {
                  const { latitude, longitude } = pos.coords;
                  mapRef.current?.setView([latitude, longitude], 15);
                  L.circleMarker([latitude, longitude], {
                    radius: 8,
                    fillColor: "#3b82f6",
                    fillOpacity: 1,
                    color: "#fff",
                    weight: 2,
                  }).addTo(mapRef.current!);
                },
                () => toast({ title: "Kunde inte hämta position", variant: "destructive" })
              );
            }}
            className="flex h-[30px] w-[30px] items-center justify-center rounded-sm border-2 border-[rgba(0,0,0,0.2)] bg-white text-gray-700 hover:bg-gray-100"
            title="Min position"
          >
            <LocateFixed className="h-4 w-4" />
          </button>
        </div>

        {/* Legend */}
        {fields.length > 0 && (
          <div className="absolute bottom-4 left-4 z-[500] rounded-lg bg-card/90 backdrop-blur border border-border shadow p-3">
            <div className="flex items-center gap-2 mb-2">
              <Layers className="h-4 w-4 text-muted-foreground" />
              <span className="text-xs font-medium">Grödor</span>
            </div>
            <div className="space-y-1">
              {[...new Set(fields.filter(f => f.crop).map(f => JSON.stringify({ crop: f.crop, code: f.crop_code })))].map((key) => {
                const { crop, code } = JSON.parse(key);
                return (
                  <div key={key} className="flex items-center gap-2">
                    <div
                      className="h-3 w-3 rounded-sm"
                      style={{ backgroundColor: getColor(code || "") }}
                    />
                    <span className="text-xs">{crop}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Multi-select action bar */}
        {isMultiSelect && selectedFieldIds.size > 0 && (
          <div className="absolute bottom-4 right-4 z-[500] rounded-lg bg-card border border-border shadow-lg p-3 flex items-center gap-3">
            <span className="text-sm font-medium">
              {selectedFieldIds.size} fält valda
            </span>
            <Link to={`/journal/new?fields=${[...selectedFieldIds].join(",")}`}>
              <Button size="sm" className="gap-2">
                <Plus className="h-3 w-3" />
                Ny journalpost
              </Button>
            </Link>
          </div>
        )}
      </div>

      <CreateFieldDialog
        open={showCreateDialog}
        onOpenChange={(open) => {
          setShowCreateDialog(open);
          if (!open) {
            cancelDrawing();
          }
        }}
        onSave={handleSaveField}
      />
    </AppLayout>
  );
};

/** Approximate polygon area in hectares using the Shoelace formula on lat/lng */
function calculatePolygonArea(coords: [number, number][]): number {
  if (coords.length < 3) return 0;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const R = 6371000; // Earth radius in meters
  let area = 0;
  for (let i = 0; i < coords.length; i++) {
    const j = (i + 1) % coords.length;
    const [lat1, lng1] = coords[i];
    const [lat2, lng2] = coords[j];
    area += toRad(lng2 - lng1) * (2 + Math.sin(toRad(lat1)) + Math.sin(toRad(lat2)));
  }
  area = Math.abs((area * R * R) / 2);
  return area / 10000; // m² to hectares
}

export default Fields;
