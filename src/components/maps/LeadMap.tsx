import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as RPointerEvent, type ReactNode } from "react";
import { Maximize2, Minus, Plus } from "lucide-react";
import { cx } from "@/components/common/ui";
import type { LeadCategory } from "@/types/lead";

/**
 * Lightweight, dependency-free slippy map.
 *
 * Renders free raster map tiles (CARTO "Positron" basemap over OpenStreetMap
 * data — no API key needed) with absolutely-positioned markers, drag-to-pan,
 * wheel / button zoom, fit-to-results and a popup for the selected marker.
 *
 * It intentionally has no third-party map dependency so the prototype runs on
 * the packages already in package.json. Swap for react-leaflet / Mapbox later
 * if you need clustering, vector tiles or drawing tools.
 *
 * Tile usage: fine for a prototype. For production traffic, use a tile plan
 * that permits commercial use (CARTO, MapTiler, Mapbox, Stadia, self-hosted…).
 */

const TILE = 256;
const MIN_ZOOM = 3;
const MAX_ZOOM = 17;
const TILE_URL = (z: number, x: number, y: number, retina: boolean) =>
  `https://${"abcd"[(x + y) % 4]}.basemaps.cartocdn.com/light_all/${z}/${x}/${y}${retina ? "@2x" : ""}.png`;

export interface MapPoint {
  id: string;
  lat: number;
  lng: number;
  category: LeadCategory;
  label?: string;
}

interface View {
  lat: number;
  lng: number;
  zoom: number;
}

const worldSize = (z: number) => TILE * Math.pow(2, z);

function project(lat: number, lng: number, z: number) {
  const w = worldSize(z);
  const siny = Math.min(Math.max(Math.sin((lat * Math.PI) / 180), -0.9999), 0.9999);
  return {
    x: ((lng + 180) / 360) * w,
    y: (0.5 - Math.log((1 + siny) / (1 - siny)) / (4 * Math.PI)) * w,
  };
}

function unproject(x: number, y: number, z: number) {
  const w = worldSize(z);
  const lng = (x / w) * 360 - 180;
  const n = Math.PI - (2 * Math.PI * y) / w;
  const lat = (180 / Math.PI) * Math.atan(Math.sinh(n));
  return { lat, lng };
}

function fitView(points: { lat: number; lng: number }[], w: number, h: number, pad = 48): View {
  if (points.length === 0) return { lat: 39.5, lng: -98.35, zoom: 4 };
  if (points.length === 1) return { lat: points[0].lat, lng: points[0].lng, zoom: 12 };
  const lats = points.map((p) => p.lat);
  const lngs = points.map((p) => p.lng);
  const minLat = Math.min(...lats), maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs), maxLng = Math.max(...lngs);
  let zoom = 13;
  for (; zoom > MIN_ZOOM; zoom--) {
    const a = project(maxLat, minLng, zoom);
    const b = project(minLat, maxLng, zoom);
    if (b.x - a.x <= w - pad * 2 && b.y - a.y <= h - pad * 2) break;
  }
  const a = project(maxLat, minLng, zoom);
  const b = project(minLat, maxLng, zoom);
  const c = unproject((a.x + b.x) / 2, (a.y + b.y) / 2, zoom);
  return { ...c, zoom };
}

const PIN: Record<LeadCategory, string> = {
  Hot: "bg-red-500",
  Warm: "bg-amber-500",
  Cold: "bg-sky-500",
};

export function LeadMap({
  points,
  selectedId,
  onSelect,
  renderPopup,
  fitKey,
  className,
}: {
  points: MapPoint[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  renderPopup?: (id: string) => ReactNode;
  /** Change this value to re-fit the map to the current points (e.g. after a new search). */
  fitKey?: string | number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [view, setView] = useState<View>({ lat: 39.5, lng: -98.35, zoom: 4 });
  const [retina, setRetina] = useState(false);
  const drag = useRef<{ x: number; y: number; cx: number; cy: number; moved: boolean } | null>(null);
  const selectedFromMap = useRef(false);
  const lastWheel = useRef(0);

  // Measure container
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setRetina(window.devicePixelRatio > 1);
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Fit to points when the fit key changes (or first time we know our size)
  const hasSize = size.w > 0 && size.h > 0;
  useEffect(() => {
    if (!hasSize) return;
    setView(fitView(points, size.w, size.h));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fitKey, hasSize]);

  // Pan to a lead selected from outside the map (e.g. the results list)
  useEffect(() => {
    if (!selectedId || !hasSize) return;
    if (selectedFromMap.current) {
      selectedFromMap.current = false;
      return;
    }
    const p = points.find((pt) => pt.id === selectedId);
    if (p) setView((v) => ({ lat: p.lat, lng: p.lng, zoom: Math.max(v.zoom, 11) }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId]);

  const center = project(view.lat, view.lng, view.zoom);
  const tl = { x: center.x - size.w / 2, y: center.y - size.h / 2 };

  const tiles = useMemo(() => {
    if (!hasSize) return [];
    const n = Math.pow(2, view.zoom);
    const out: { key: string; src: string; left: number; top: number }[] = [];
    const x0 = Math.floor(tl.x / TILE), x1 = Math.floor((tl.x + size.w) / TILE);
    const y0 = Math.max(0, Math.floor(tl.y / TILE)), y1 = Math.min(n - 1, Math.floor((tl.y + size.h) / TILE));
    for (let x = x0; x <= x1; x++) {
      for (let y = y0; y <= y1; y++) {
        const wx = ((x % n) + n) % n;
        out.push({ key: `${view.zoom}/${x}/${y}`, src: TILE_URL(view.zoom, wx, y, retina), left: x * TILE - tl.x, top: y * TILE - tl.y });
      }
    }
    return out;
  }, [hasSize, view.zoom, tl.x, tl.y, size.w, size.h, retina]);

  const zoomAt = useCallback(
    (delta: number, px?: number, py?: number) => {
      setView((v) => {
        const z2 = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, v.zoom + delta));
        if (z2 === v.zoom) return v;
        const ax = px ?? size.w / 2;
        const ay = py ?? size.h / 2;
        const c = project(v.lat, v.lng, v.zoom);
        const anchor = unproject(c.x - size.w / 2 + ax, c.y - size.h / 2 + ay, v.zoom);
        const a2 = project(anchor.lat, anchor.lng, z2);
        const c2 = unproject(a2.x - ax + size.w / 2, a2.y - ay + size.h / 2, z2);
        return { ...c2, zoom: z2 };
      });
    },
    [size.w, size.h],
  );

  // Non-passive wheel listener so we can prevent page scroll while zooming
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const now = Date.now();
      if (now - lastWheel.current < 180) return;
      lastWheel.current = now;
      const r = el.getBoundingClientRect();
      zoomAt(e.deltaY < 0 ? 1 : -1, e.clientX - r.left, e.clientY - r.top);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [zoomAt]);

  const onPointerDown = (e: RPointerEvent) => {
    if (e.button !== 0) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, cx: center.x, cy: center.y, moved: false };
  };
  const onPointerMove = (e: RPointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (!d.moved && Math.abs(dx) + Math.abs(dy) < 4) return;
    d.moved = true;
    const c = unproject(d.cx - dx, d.cy - dy, view.zoom);
    setView((v) => ({ ...v, lat: Math.max(-85, Math.min(85, c.lat)), lng: c.lng }));
  };
  const onPointerUp = () => {
    const d = drag.current;
    drag.current = null;
    if (d && !d.moved) onSelect(null); // click on empty map closes popup
  };

  const markers = points
    .map((p) => {
      const pp = project(p.lat, p.lng, view.zoom);
      return { ...p, left: pp.x - tl.x, top: pp.y - tl.y };
    })
    .filter((m) => m.left > -40 && m.top > -40 && m.left < size.w + 40 && m.top < size.h + 40);

  const selected = markers.find((m) => m.id === selectedId);

  return (
    <div
      ref={ref}
      data-testid="lead-map"
      className={cx(
        "relative h-full min-h-[320px] w-full touch-none select-none overflow-hidden bg-[#f2efe9]",
        drag.current?.moved ? "cursor-grabbing" : "cursor-grab",
        className,
      )}
      style={{ backgroundImage: "linear-gradient(#e7e3da 1px, transparent 1px), linear-gradient(90deg, #e7e3da 1px, transparent 1px)", backgroundSize: "64px 64px" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={() => (drag.current = null)}
    >
      {tiles.map((t) => (
        <img
          key={t.key}
          src={t.src}
          alt=""
          draggable={false}
          className="pointer-events-none absolute h-64 w-64 max-w-none"
          style={{ left: t.left, top: t.top }}
          onError={(e) => ((e.currentTarget as HTMLImageElement).style.visibility = "hidden")}
        />
      ))}

      {markers.map((m) => {
        const isSel = m.id === selectedId;
        return (
          <button
            key={m.id}
            type="button"
            data-testid="map-marker"
            data-lead-id={m.id}
            title={m.label}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              selectedFromMap.current = true;
              onSelect(m.id);
            }}
            className={cx("absolute -translate-x-1/2 -translate-y-1/2 rounded-full p-1.5", isSel ? "z-20" : "z-10 hover:z-20")}
            style={{ left: m.left, top: m.top }}
          >
            <span className="relative flex items-center justify-center">
              {isSel && <span className="absolute h-8 w-8 animate-ping rounded-full bg-slate-900/20" />}
              <span
                className={cx(
                  "block rounded-full border-2 border-white shadow-md shadow-slate-900/30 transition-transform",
                  isSel ? "h-5 w-5 ring-4 ring-slate-900/80" : "h-3.5 w-3.5 hover:scale-125",
                  PIN[m.category],
                )}
              />
            </span>
          </button>
        );
      })}

      {selected && renderPopup && (
        <div
          className="absolute z-30 w-72 -translate-x-1/2 -translate-y-full"
          style={{ left: Math.min(Math.max(selected.left, 150), size.w - 150), top: selected.top - 18 }}
          onPointerDown={(e) => e.stopPropagation()}
          onPointerUp={(e) => e.stopPropagation()}
        >
          <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-xl shadow-slate-900/15" data-testid="map-popup">
            {renderPopup(selected.id)}
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="absolute right-3 top-3 z-40 flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-md" onPointerDown={(e) => e.stopPropagation()}>
        <button className="p-2 text-slate-600 hover:bg-slate-50" onClick={() => zoomAt(1)} aria-label="Zoom in">
          <Plus className="h-4 w-4" />
        </button>
        <button className="border-t border-slate-100 p-2 text-slate-600 hover:bg-slate-50" onClick={() => zoomAt(-1)} aria-label="Zoom out">
          <Minus className="h-4 w-4" />
        </button>
        <button className="border-t border-slate-100 p-2 text-slate-600 hover:bg-slate-50" onClick={() => setView(fitView(points, size.w, size.h))} aria-label="Fit all results" title="Fit all results">
          <Maximize2 className="h-4 w-4" />
        </button>
      </div>

      <div className="absolute bottom-2 left-2 z-40 flex items-center gap-3 rounded-md bg-white/90 px-2 py-1 text-[11px] text-slate-600 shadow-sm" onPointerDown={(e) => e.stopPropagation()}>
        <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-red-500" />Hot</span>
        <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-amber-500" />Warm</span>
        <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-sky-500" />Cold</span>
      </div>
      <div className="absolute bottom-0 right-0 z-40 bg-white/80 px-1.5 py-0.5 text-[10px] text-slate-500" onPointerDown={(e) => e.stopPropagation()}>
        ©{" "}
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer" className="hover:underline">
          OpenStreetMap
        </a>{" "}
        contributors ©{" "}
        <a href="https://carto.com/attributions" target="_blank" rel="noreferrer" className="hover:underline">
          CARTO
        </a>
      </div>
    </div>
  );
}
