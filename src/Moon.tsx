/// <reference types="vite/client" />
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Minus, Move, Plus, RotateCcw } from 'lucide-react';
import './moon.css';

type LunarSite = { id: string; name: string; lat: number; lon: number };
type MoonProps = {
  sites: LunarSite[];
  selectedId: string;
  onSelect: (id: string) => void;
  mutedIds?: string[];
};
type View = { lon: number; lat: number; zoom: number };
type Texture = { data: Uint8ClampedArray; width: number; height: number };

const INITIAL_VIEW: View = { lon: -15, lat: -20, zoom: 1 };
const DEG = Math.PI / 180;
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const wrap = (value: number) => ((value + 180) % 360 + 360) % 360 - 180;

function project(lat: number, lon: number, view: View) {
  const phi = lat * DEG;
  const delta = (lon - view.lon) * DEG;
  const origin = view.lat * DEG;
  return {
    x: Math.cos(phi) * Math.sin(delta),
    y: Math.sin(phi) * Math.cos(origin) - Math.cos(phi) * Math.cos(delta) * Math.sin(origin),
    z: Math.sin(phi) * Math.sin(origin) + Math.cos(phi) * Math.cos(delta) * Math.cos(origin),
  };
}

/** Orthographic reference globe. Lighting is decorative, never a mission prediction. */
export default function Moon({ sites, selectedId, onSelect, mutedIds = [] }: MoonProps) {
  const viewport = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const texture = useRef<Texture | null>(null);
  const pointer = useRef<{ id: number; x: number; y: number; view: View } | null>(null);
  const [view, setView] = useState<View>(INITIAL_VIEW);
  const [size, setSize] = useState({ width: 560, height: 450 });
  const [textureStatus, setTextureStatus] = useState<'loading' | 'ready' | 'unavailable'>('loading');
  const [dragging, setDragging] = useState(false);
  const [canvasAvailable, setCanvasAvailable] = useState(true);
  const radius = Math.min(size.width * 0.405, size.height * 0.43, 245) * view.zoom;
  const cx = size.width / 2;
  const cy = size.height / 2 + 2;
  const selected = sites.find((site) => site.id === selectedId);

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const measure = () => {
      const box = element.getBoundingClientRect();
      if (box.width && box.height) setSize({ width: box.width, height: box.height });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let active = true;
    const img = new Image();
    img.onload = () => {
      if (!active) return;
      try {
        const offscreen = document.createElement('canvas');
        offscreen.width = img.naturalWidth;
        offscreen.height = img.naturalHeight;
        const ctx = offscreen.getContext('2d', { willReadFrequently: true });
        if (!ctx) throw new Error('Canvas unavailable');
        ctx.drawImage(img, 0, 0);
        texture.current = {
          data: ctx.getImageData(0, 0, offscreen.width, offscreen.height).data,
          width: offscreen.width,
          height: offscreen.height,
        };
        setTextureStatus('ready');
      } catch {
        setTextureStatus('unavailable');
      }
    };
    img.onerror = () => { if (active) setTextureStatus('unavailable'); };
    img.src = `${import.meta.env.BASE_URL}moon-color.jpg`;
    return () => { active = false; img.onload = null; img.onerror = null; };
  }, []);

  useEffect(() => {
    if (!selected) return;
    setView((current) => project(selected.lat, selected.lon, current).z < 0.2
      ? { ...current, lon: wrap(selected.lon), lat: clamp(selected.lat, -72, 72) }
      : current);
  }, [selected?.id, selected?.lat, selected?.lon]);

  const draw = useCallback(() => {
    const element = canvas.current;
    if (!element) return;
    const ctx = element.getContext('2d');
    if (!ctx) { setCanvasAvailable(false); return; }
    // A bounded buffer keeps dragging responsive on small devices.
    const scale = Math.min(window.devicePixelRatio || 1, 1.35, 760 / size.width);
    const width = Math.max(1, Math.round(size.width * scale));
    const height = Math.max(1, Math.round(size.height * scale));
    if (element.width !== width || element.height !== height) {
      element.width = width;
      element.height = height;
    }
    ctx.clearRect(0, 0, width, height);
    const r = radius * scale;
    const centerX = cx * scale;
    const centerY = cy * scale;
    const left = Math.max(0, Math.floor(centerX - r));
    const top = Math.max(0, Math.floor(centerY - r));
    const right = Math.min(width, Math.ceil(centerX + r));
    const bottom = Math.min(height, Math.ceil(centerY + r));
    const image = ctx.createImageData(right - left, bottom - top);
    const pixels = image.data;
    const cosOrigin = Math.cos(view.lat * DEG);
    const sinOrigin = Math.sin(view.lat * DEG);
    const tex = texture.current;
    const imageWidth = right - left;
    for (let py = top; py < bottom; py++) {
      const ny = -(py + 0.5 - centerY) / r;
      for (let px = left; px < right; px++) {
        const nx = (px + 0.5 - centerX) / r;
        const distance = nx * nx + ny * ny;
        if (distance > 1) continue;
        const nz = Math.sqrt(1 - distance);
        const lat = Math.asin(clamp(ny * cosOrigin + nz * sinOrigin, -1, 1));
        const lon = view.lon * DEG + Math.atan2(nx, nz * cosOrigin - ny * sinOrigin);
        const u = ((lon / (2 * Math.PI) + 0.5) % 1 + 1) % 1;
        const v = clamp(0.5 - lat / Math.PI, 0, 0.999999);
        const target = ((py - top) * imageWidth + px - left) * 4;
        // Fixed studio-style light. It does not encode date, season, or insolation.
        const light = 0.32 + 0.82 * Math.max(0, -0.42 * nx + 0.25 * ny + 0.872 * nz);
        const limb = 0.73 + 0.27 * Math.sqrt(nz);
        const source = tex ? (Math.floor(v * tex.height) * tex.width + Math.floor(u * tex.width)) * 4 : 0;
        pixels[target] = (tex ? tex.data[source] : 154) * light * limb;
        pixels[target + 1] = (tex ? tex.data[source + 1] : 159) * light * limb;
        pixels[target + 2] = (tex ? tex.data[source + 2] : 153) * light * limb;
        pixels[target + 3] = Math.round(Math.min(1, (1 - Math.sqrt(distance)) * r) * 255);
      }
    }
    ctx.putImageData(image, left, top);

    ctx.save();
    ctx.strokeStyle = 'rgba(215, 233, 210, 0.09)';
    ctx.lineWidth = 0.7 * scale;
    function curve(getPoint: (step: number) => { lat: number; lon: number }, count: number) {
      ctx!.beginPath();
      let visible = false;
      for (let i = 0; i <= count; i++) {
        const coord = getPoint(i);
        const point = project(coord.lat, coord.lon, view);
        if (point.z < 0.015) { visible = false; continue; }
        const x = centerX + point.x * r;
        const y = centerY - point.y * r;
        if (visible) ctx!.lineTo(x, y); else ctx!.moveTo(x, y);
        visible = true;
      }
      ctx!.stroke();
    }
    for (let lat = -60; lat <= 60; lat += 30) curve((i) => ({ lat, lon: i * 2 - 180 }), 180);
    for (let lon = -180; lon < 180; lon += 30) curve((i) => ({ lat: i * 2 - 90, lon }), 90);
    ctx.beginPath();
    ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(206, 224, 190, 0.16)';
    ctx.lineWidth = scale;
    ctx.stroke();
    ctx.restore();
  }, [cx, cy, radius, size.width, size.height, view]);

  useEffect(() => {
    const frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [draw, textureStatus]);

  const markers = useMemo(() => sites.map((site) => ({ ...site, point: project(site.lat, site.lon, view) })), [sites, view]);
  const changeZoom = (delta: number) => setView((current) => ({ ...current, zoom: clamp(current.zoom + delta, 0.8, 1.2) }));
  const stopDrag = () => { pointer.current = null; setDragging(false); };

  return (
    <div className="lunar-globe">
      <div className="lunar-globe-hint"><Move size={12} aria-hidden="true" /> Arraste para explorar</div>
      <div
        className={`lunar-viewport${dragging ? ' lunar-is-dragging' : ''}`}
        ref={viewport}
        tabIndex={0}
        role="group"
        aria-label="Globo lunar interativo. Arraste ou use as setas para girar. Use os botões para selecionar uma região."
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return;
          const moves: Record<string, [number, number]> = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, 8], ArrowDown: [0, -8] };
          const move = moves[event.key];
          if (!move) return;
          event.preventDefault();
          setView((current) => ({ ...current, lon: wrap(current.lon + move[0]), lat: clamp(current.lat + move[1], -85, 85) }));
        }}
        onPointerDown={(event) => {
          if (event.button !== 0 || (event.target as HTMLElement).closest('button, a')) return;
          pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY, view };
          event.currentTarget.setPointerCapture(event.pointerId);
          setDragging(true);
        }}
        onPointerMove={(event) => {
          const start = pointer.current;
          if (!start || start.id !== event.pointerId) return;
          setView({
            ...start.view,
            lon: wrap(start.view.lon - (event.clientX - start.x) * 0.28),
            lat: clamp(start.view.lat + (event.clientY - start.y) * 0.28, -85, 85),
          });
        }}
        onPointerUp={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
          stopDrag();
        }}
        onPointerCancel={stopDrag}
        onLostPointerCapture={stopDrag}
      >
        <div className="lunar-orbit lunar-orbit-one" aria-hidden="true" />
        <div className="lunar-orbit lunar-orbit-two" aria-hidden="true" />
        <div className="lunar-crosshair lunar-crosshair-left" aria-hidden="true">+</div>
        <div className="lunar-crosshair lunar-crosshair-right" aria-hidden="true">+</div>
        <canvas className="lunar-canvas" ref={canvas} aria-hidden="true" />
        {!canvasAvailable && <div className="lunar-fallback" role="status">A visualização do globo não está disponível neste navegador. Explore as regiões pela lista.</div>}
        <span className="lunar-axis-label" style={{ left: cx, top: Math.max(10, cy - radius - 24) }} aria-hidden="true">N</span>
        <span className="lunar-axis-label" style={{ left: cx, top: Math.min(size.height - 20, cy + radius + 12) }} aria-hidden="true">S</span>
        {canvasAvailable && markers.filter(({ point }) => point.z > 0.025).map((site) => {
          const active = site.id === selectedId;
          const muted = mutedIds.includes(site.id);
          return (
            <button
              type="button"
              key={site.id}
              className={`lunar-site${active ? ' lunar-site-active' : ''}${muted ? ' lunar-site-muted' : ''}`}
              style={{ left: cx + site.point.x * radius, top: cy - site.point.y * radius }}
              onClick={() => onSelect(site.id)}
              aria-label={`Selecionar ${site.name}`}
              aria-pressed={active}
              title={site.name}
            >
              <span className="lunar-site-ring" /><span className="lunar-site-dot" />
              <span className={`lunar-site-label${site.point.x > 0.48 ? ' lunar-label-left' : ''}`}>
                <span>{site.name}</span>
                {active && <span className="lunar-site-coordinates">{Math.abs(site.lat).toFixed(1)}° {site.lat < 0 ? 'S' : 'N'} · {Math.abs(site.lon).toFixed(1)}° {site.lon < 0 ? 'O' : 'L'}</span>}
              </span>
            </button>
          );
        })}
      </div>
      <div className="lunar-view-controls" aria-label="Controles do globo">
        <button type="button" onClick={() => changeZoom(-0.1)} disabled={view.zoom <= 0.8001} aria-label="Diminuir globo" title="Diminuir"><Minus size={16} /></button>
        <button type="button" onClick={() => changeZoom(0.1)} disabled={view.zoom >= 1.1999} aria-label="Ampliar globo" title="Ampliar"><Plus size={16} /></button>
        <span className="lunar-control-separator" />
        <button type="button" onClick={() => setView(INITIAL_VIEW)} aria-label="Restaurar posição inicial do globo" title="Restaurar posição"><RotateCcw size={14} /></button>
      </div>
      <div className="lunar-globe-caption">
        <span>Referência visual • Coordenadas aproximadas</span>
        <span className="lunar-credit">{textureStatus === 'unavailable' ? 'Textura indisponível' : 'Textura: '}<a href="https://svs.gsfc.nasa.gov/4720/" target="_blank" rel="noreferrer">NASA SVS <ArrowUpRight size={10} aria-hidden="true" /></a></span>
      </div>
      <span className="lunar-light-note">Luz ilustrativa</span>
    </div>
  );
}
