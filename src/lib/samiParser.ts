export interface ParsedField {
  blockId: string;
  parcelId: string;
  name: string;
  crop: string;
  cropCode: string;
  areaHectares: number;
  polygon: [number, number][]; // [lat, lng][]
}

let proj4Initialized = false;
let proj4Module: any = null;

async function getProj4() {
  if (!proj4Initialized) {
    proj4Module = (await import("proj4")).default;
    proj4Module.defs(
      "EPSG:3006",
      "+proj=utm +zone=33 +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs"
    );
    proj4Initialized = true;
  }
  return proj4Module;
}

function parsePolygonString(polygonStr: string, proj4Fn: any): [number, number][] {
  const match = polygonStr.match(/POLYGON\s*\(\((.*)\)\)/);
  if (!match) {
    console.warn("No polygon match for:", polygonStr.substring(0, 100));
    return [];
  }

  const coords: [number, number][] = [];
  const pairs = match[1].split(",");
  
  for (const pair of pairs) {
    const parts = pair.trim().split(/\s+/);
    if (parts.length < 2) continue;
    const x = Number(parts[0]);
    const y = Number(parts[1]);
    if (!isFinite(x) || !isFinite(y)) {
      console.warn("Skipping invalid coordinate:", parts);
      continue;
    }
    try {
      const [lng, lat] = proj4Fn("EPSG:3006", "EPSG:4326", [x, y]);
      if (isFinite(lat) && isFinite(lng)) {
        coords.push([lat, lng]);
      }
    } catch (e) {
      console.warn("proj4 conversion failed for:", x, y, e);
    }
  }

  return coords;
}

export async function parseSamiXml(xmlString: string): Promise<ParsedField[]> {
  const proj4Fn = await getProj4();
  const parser = new DOMParser();
  const doc = parser.parseFromString(xmlString, "text/xml");
  const fields: ParsedField[] = [];

  const parseError = doc.querySelector("parsererror");
  if (parseError) {
    console.error("XML parse error:", parseError.textContent);
    throw new Error("XML-filen kunde inte tolkas: " + (parseError.textContent?.substring(0, 100) || ""));
  }

  const blocks = doc.querySelectorAll("BLOCK");
  console.log("Found blocks:", blocks.length);

  blocks.forEach((block) => {
    const blockId = block.querySelector("BLOCKID")?.textContent || "";
    const parcels = block.querySelectorAll("PARCEL");

    parcels.forEach((parcel) => {
      const parcelId = parcel.querySelector("PARCELID")?.textContent || "";
      const polygonStr = parcel.querySelector("POLYGON")?.textContent || "";
      const polygon = parsePolygonString(polygonStr, proj4Fn);

      if (polygon.length === 0) return;

      let areaHectares = 0;
      let crop = "";
      let cropCode = "";

      const supportValues = parcel.querySelectorAll("SUPPORTVALUE");
      supportValues.forEach((sv) => {
        const type = sv.getAttribute("Type");
        if (type === "AREA") {
          areaHectares = parseFloat(sv.querySelector("VALUE")?.textContent || "0");
        }
        if (type === "CROPCODE") {
          crop = sv.querySelector("DESCR")?.textContent || "";
          cropCode = sv.querySelector("VALUE")?.textContent || "";
        }
      });

      const charLabel = parcel.querySelector("CHAR")?.textContent || "";
      const index = parcel.querySelector("INDEX")?.textContent || "";

      fields.push({
        blockId,
        parcelId,
        name: `Skifte ${index}${charLabel}`,
        crop,
        cropCode,
        areaHectares,
        polygon,
      });
    });
  });

  console.log("Parsed fields:", fields.length);
  return fields;
}
