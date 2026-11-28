import { feature } from 'topojson-client';
import worldAtlas from 'world-atlas/countries-110m.json';

export const MAP_W = 1440;
export const MAP_H = 720;

type Ring = number[][];
type Geom = { type: string; coordinates: unknown };

interface AtlasTopology {
  objects: {
    countries: unknown;
    land: unknown;
  };
}

const atlas = worldAtlas as unknown as AtlasTopology;

export function project(lat: number, lon: number): [number, number] {
  const x = ((lon + 180) / 360) * MAP_W;
  const y = ((90 - lat) / 180) * MAP_H;
  return [x, y];
}

function addRing(path: Path2D, ring: Ring): void {
  let started = false;
  let prevLon = 0;
  for (const point of ring) {
    const lon = point[0];
    const lat = point[1];
    const [x, y] = project(lat, lon);
    if (!started || Math.abs(lon - prevLon) > 180) path.moveTo(x, y);
    else path.lineTo(x, y);
    started = true;
    prevLon = lon;
  }
}

function addGeometry(path: Path2D, geometry: Geom | null): void {
  if (!geometry) return;
  const coords = geometry.coordinates as Ring[] | Ring[][];
  if (geometry.type === 'Polygon') {
    for (const ring of coords as Ring[]) addRing(path, ring);
    return;
  }
  if (geometry.type === 'MultiPolygon') {
    for (const polygon of coords as Ring[][]) {
      for (const ring of polygon) addRing(path, ring);
    }
  }
}

function centroid(geometry: Geom | null): [number, number] {
  if (!geometry) return [0, 0];
  const coords = geometry.coordinates as Ring[] | Ring[][];
  const ring = geometry.type === 'Polygon' ? (coords as Ring[])[0] : (coords as Ring[][])[0]?.[0];
  if (!ring?.length) return [0, 0];
  let lon = 0;
  let lat = 0;
  const step = Math.max(1, Math.floor(ring.length / 24));
  let n = 0;
  for (let i = 0; i < ring.length; i += step) {
    lon += ring[i][0];
    lat += ring[i][1];
    n += 1;
  }
  return [lon / n, lat / n];
}

function continentOf(lon: number, lat: number): string {
  if (lat < -56) return 'antarctica';
  if (lon < -25 && lat > 12) return 'namerica';
  if (lon < -25) return 'samerica';
  if (lon > 108 && lat < 12 && lat > -50) return 'oceania';
  if (lon > -20 && lon < 55 && lat < 36 && lat > -36) return 'africa';
  if (lat >= 34 && lon >= -25 && lon < 48) return 'europe';
  return 'asia';
}

const WASH: Record<string, string[]> = {
  europe: ['#c5d2ae', '#dcc7b2', '#b7c6a0', '#e4d0b8'],
  asia: ['#e3d0a2', '#d8c09a', '#cbb48a', '#e7d7b4'],
  africa: ['#e4c49a', '#d9ae7c', '#efd4ae', '#e0b888'],
  namerica: ['#b9d0c6', '#c9d8c2', '#d4c8b0', '#a9c4bc'],
  samerica: ['#8fba9c', '#a8c6a0', '#c5d4a6', '#7eae96'],
  oceania: ['#e6c6a6', '#d8b898', '#c9d2b2', '#efd0b4'],
  antarctica: ['#e6e0d4', '#ddd4c8'],
};

function wash(continent: string, salt: number): string {
  const palette = WASH[continent] ?? WASH.asia;
  return palette[salt % palette.length];
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function sunLongitude(date: Date): number {
  const hours = date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600;
  let lon = (12 - hours) * 15;
  if (lon > 180) lon -= 360;
  if (lon < -180) lon += 360;
  return lon;
}

function declination(date: Date): number {
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  const day = (date.getTime() - start) / 86400000;
  return -23.44 * Math.cos((2 * Math.PI * (day + 10)) / 365);
}

function sunAltitude(lat: number, lon: number, sunLon: number, dec: number): number {
  const ha = ((lon - sunLon) * Math.PI) / 180;
  const phi = (lat * Math.PI) / 180;
  const delta = (dec * Math.PI) / 180;
  const sinAlt = Math.sin(phi) * Math.sin(delta) + Math.cos(phi) * Math.cos(delta) * Math.cos(ha);
  return (Math.asin(Math.max(-1, Math.min(1, sinAlt))) * 180) / Math.PI;
}

const countries = feature(atlas, atlas.objects.countries);
const land = feature(atlas, atlas.objects.land);

const countryPaths = (countries.features ?? [])
  .filter((item) => item.geometry)
  .map((item, index) => {
    const path = new Path2D();
    addGeometry(path, item.geometry);
    const [lon, lat] = centroid(item.geometry);
    return { path, color: wash(continentOf(lon, lat), index) };
  });

const landPath = new Path2D();
addGeometry(landPath, land.geometry ?? null);

const rand = mulberry32(0x7a1e);
const STARS = Array.from({ length: 90 }, () => ({
  x: rand() * MAP_W,
  y: rand() * MAP_H,
  s: 0.8 + rand() * 1.6,
}));

const CLOUDS = Array.from({ length: 9 }, () => ({
  x: rand() * MAP_W,
  y: 40 + rand() * (MAP_H - 80),
  rx: 46 + rand() * 70,
  ry: 12 + rand() * 12,
  speed: 4 + rand() * 10,
}));

export interface Camera {
  cx: number;
  cy: number;
  s: number;
}

export class StoryMap {
  readonly canvas: HTMLCanvasElement;
  readonly ctx: CanvasRenderingContext2D;
  readonly camera: Camera = { cx: MAP_W / 2, cy: MAP_H / 2, s: 1 };
  viewW = 1;
  viewH = 1;
  private plate: HTMLCanvasElement;
  private night: HTMLCanvasElement;
  private nightKey = '';
  private dpr = 1;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Could not open the atlas');
    this.ctx = ctx;
    this.plate = document.createElement('canvas');
    this.plate.width = MAP_W;
    this.plate.height = MAP_H;
    this.night = document.createElement('canvas');
    this.night.width = 360;
    this.night.height = 180;
    this.paintPlate();
  }

  resize(): void {
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    this.viewW = this.canvas.clientWidth;
    this.viewH = this.canvas.clientHeight;
    this.canvas.width = Math.max(1, Math.round(this.viewW * this.dpr));
    this.canvas.height = Math.max(1, Math.round(this.viewH * this.dpr));
  }

  fit(): void {
    if (this.viewW < 2 || this.viewH < 2) return;
    this.camera.s = Math.min(this.viewW / MAP_W, this.viewH / MAP_H) * 0.98;
    this.camera.cx = MAP_W / 2;
    this.camera.cy = MAP_H / 2;
    this.clamp();
  }

  clamp(): void {
    const minS = Math.min(this.viewW / MAP_W, this.viewH / MAP_H) * 0.72;
    this.camera.s = Math.max(minS, Math.min(18, this.camera.s));
    const marginX = this.viewW / this.camera.s / 2;
    const marginY = this.viewH / this.camera.s / 2;
    this.camera.cx = Math.max(marginX * 0.15, Math.min(MAP_W - marginX * 0.15, this.camera.cx));
    this.camera.cy = Math.max(marginY * 0.15, Math.min(MAP_H - marginY * 0.15, this.camera.cy));
  }

  screenToMap(sx: number, sy: number): [number, number] {
    return [(sx - this.viewW / 2) / this.camera.s + this.camera.cx, (sy - this.viewH / 2) / this.camera.s + this.camera.cy];
  }

  mapToScreen(mx: number, my: number): [number, number] {
    return [this.viewW / 2 + (mx - this.camera.cx) * this.camera.s, this.viewH / 2 + (my - this.camera.cy) * this.camera.s];
  }

  zoomAt(sx: number, sy: number, factor: number): void {
    const before = this.screenToMap(sx, sy);
    this.camera.s *= factor;
    this.clamp();
    const after = this.screenToMap(sx, sy);
    this.camera.cx += before[0] - after[0];
    this.camera.cy += before[1] - after[1];
    this.clamp();
  }

  render(now: number, date: Date, still: boolean): void {
    this.ensureNight(date);
    const ctx = this.ctx;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, this.viewW, this.viewH);
    ctx.fillStyle = '#cbb892';
    ctx.fillRect(0, 0, this.viewW, this.viewH);
    ctx.save();
    ctx.translate(this.viewW / 2, this.viewH / 2);
    ctx.scale(this.camera.s, this.camera.s);
    ctx.translate(-this.camera.cx, -this.camera.cy);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(this.plate, 0, 0);
    this.drawStars(ctx, date);
    ctx.lineWidth = 1.15;
    ctx.strokeStyle = 'rgba(70, 48, 28, 0.35)';
    ctx.stroke(landPath);
    ctx.lineWidth = 0.9;
    ctx.strokeStyle = '#2a2118';
    ctx.stroke(landPath);
    this.drawClouds(ctx, now, still);
    this.drawShips(ctx, now, still);
    this.drawSerpents(ctx, now, still);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(this.night, 0, 0, MAP_W, MAP_H);
    ctx.restore();
    this.drawVignette(ctx);
    this.drawFrame(ctx);
  }

  private paintPlate(): void {
    const ctx = this.plate.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#d9c7a0';
    ctx.fillRect(0, 0, MAP_W, MAP_H);
    const sea = ctx.createLinearGradient(0, 0, 0, MAP_H);
    sea.addColorStop(0, '#6f8f98');
    sea.addColorStop(0.45, '#7ea8a4');
    sea.addColorStop(1, '#5e7f86');
    ctx.fillStyle = sea;
    ctx.fillRect(0, 0, MAP_W, MAP_H);
    const blooms: Array<[number, number, number, string]> = [
      [280, 250, 220, 'rgba(190, 214, 206, 0.35)'],
      [520, 420, 260, 'rgba(70, 120, 130, 0.28)'],
      [860, 300, 240, 'rgba(120, 160, 150, 0.25)'],
      [1180, 380, 280, 'rgba(40, 90, 110, 0.3)'],
      [200, 520, 180, 'rgba(230, 210, 170, 0.2)'],
    ];
    for (const [x, y, r, color] of blooms) {
      const g = ctx.createRadialGradient(x, y, 10, x, y, r);
      g.addColorStop(0, color);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = 'rgba(70, 50, 30, 0.13)';
    ctx.lineWidth = 0.6;
    for (let lon = -180; lon <= 180; lon += 30) {
      const [x] = project(0, lon);
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, MAP_H);
      ctx.stroke();
    }
    for (let lat = -60; lat <= 60; lat += 30) {
      const [, y] = project(lat, 0);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(MAP_W, y);
      ctx.stroke();
    }
    for (const country of countryPaths) {
      ctx.fillStyle = country.color;
      ctx.fill(country.path);
    }
    ctx.save();
    ctx.clip(landPath);
    const stains: Array<[number, number, number, string]> = [
      [740, 180, 160, 'rgba(120, 150, 90, 0.18)'],
      [980, 250, 140, 'rgba(180, 120, 70, 0.16)'],
      [640, 280, 120, 'rgba(90, 120, 80, 0.14)'],
      [420, 220, 130, 'rgba(70, 110, 100, 0.15)'],
      [260, 260, 110, 'rgba(150, 120, 70, 0.12)'],
      [1100, 420, 100, 'rgba(200, 140, 90, 0.16)'],
      [480, 480, 90, 'rgba(80, 130, 90, 0.18)'],
    ];
    for (const [x, y, r, color] of stains) {
      const g = ctx.createRadialGradient(x, y, 8, x, y, r);
      g.addColorStop(0, color);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    const grain = mulberry32(99);
    ctx.fillStyle = 'rgba(60, 40, 20, 0.05)';
    for (let i = 0; i < 2800; i += 1) {
      ctx.fillRect(grain() * MAP_W, grain() * MAP_H, 1.2, 1.2);
    }
    ctx.restore();
    ctx.fillStyle = 'rgba(90, 60, 30, 0.05)';
    ctx.beginPath();
    ctx.arc(180, 120, 70, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = 'italic 28px Georgia, serif';
    ctx.fillStyle = 'rgba(55, 40, 24, 0.28)';
    ctx.fillText('The Storybook Atlas', 980, 560);
  }

  private ensureNight(date: Date): void {
    const key = date.toISOString().slice(0, 16);
    if (key === this.nightKey) return;
    this.nightKey = key;
    const ctx = this.night.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, 360, 180);
    const sunLon = sunLongitude(date);
    const dec = declination(date);
    const cols = 120;
    const rows = 60;
    for (let y = 0; y < rows; y += 1) {
      for (let x = 0; x < cols; x += 1) {
        const lon = -180 + ((x + 0.5) / cols) * 360;
        const lat = 90 - ((y + 0.5) / rows) * 180;
        const alt = sunAltitude(lat, lon, sunLon, dec);
        if (alt < 6) {
          const night = Math.max(0, Math.min(0.58, (6 - alt) / 28));
          ctx.fillStyle = `rgba(16, 24, 48, ${night})`;
          ctx.fillRect((x * 360) / cols, (y * 180) / rows, 360 / cols + 0.4, 180 / rows + 0.4);
        } else {
          const warm = Math.min(0.1, alt / 700);
          ctx.fillStyle = `rgba(255, 220, 160, ${warm})`;
          ctx.fillRect((x * 360) / cols, (y * 180) / rows, 360 / cols + 0.4, 180 / rows + 0.4);
        }
      }
    }
  }

  private drawStars(ctx: CanvasRenderingContext2D, date: Date): void {
    const sunLon = sunLongitude(date);
    const dec = declination(date);
    ctx.fillStyle = '#f7f1de';
    for (const star of STARS) {
      const lon = (star.x / MAP_W) * 360 - 180;
      const lat = 90 - (star.y / MAP_H) * 180;
      const alt = sunAltitude(lat, lon, sunLon, dec);
      if (alt > -4) continue;
      ctx.globalAlpha = Math.min(0.85, (-alt - 4) / 20);
      ctx.fillRect(star.x, star.y, star.s, star.s);
    }
    ctx.globalAlpha = 1;
  }

  private drawClouds(ctx: CanvasRenderingContext2D, now: number, still: boolean): void {
    const t = still ? 0 : now / 1000;
    ctx.fillStyle = 'rgba(255, 250, 240, 0.28)';
    for (const cloud of CLOUDS) {
      const x = (cloud.x + t * cloud.speed) % (MAP_W + 160) - 80;
      ctx.beginPath();
      ctx.ellipse(x, cloud.y, cloud.rx, cloud.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(x + cloud.rx * 0.45, cloud.y - 4, cloud.rx * 0.55, cloud.ry * 0.8, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  private drawShips(ctx: CanvasRenderingContext2D, now: number, still: boolean): void {
    const t = still ? 0.2 : (now / 1000) * 0.012;
    const routes = [
      { lat: 28, lon: -46, dlat: 6, dlon: 36 },
      { lat: 8, lon: 62, dlat: -8, dlon: 28 },
      { lat: 18, lon: 168, dlat: 5, dlon: -34 },
    ];
    routes.forEach((route, index) => {
      const p = (t + index * 0.33) % 1;
      const lat = route.lat + route.dlat * p;
      const lon = route.lon + route.dlon * p;
      const [x, y] = project(lat, lon);
      this.ship(ctx, x, y, index);
    });
  }

  private ship(ctx: CanvasRenderingContext2D, x: number, y: number, index: number): void {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(index === 2 ? -0.2 : 0.15);
    ctx.fillStyle = '#3a2a1c';
    ctx.beginPath();
    ctx.moveTo(-16, 2);
    ctx.lineTo(14, 2);
    ctx.lineTo(9, 9);
    ctx.lineTo(-11, 9);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#2a2118';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-2, 2);
    ctx.lineTo(-2, -20);
    ctx.stroke();
    ctx.fillStyle = index === 1 ? '#f4e1b0' : '#f7f1de';
    ctx.beginPath();
    ctx.moveTo(-2, -18);
    ctx.lineTo(14, -2);
    ctx.lineTo(-2, -1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  private drawSerpents(ctx: CanvasRenderingContext2D, now: number, still: boolean): void {
    const phase = still ? 0.6 : now / 900;
    this.serpent(ctx, project(-32, -20)[0], project(-32, -20)[1], phase, 150);
    this.serpent(ctx, project(6, -150)[0], project(6, -150)[1], phase + 1.4, 120);
  }

  private serpent(ctx: CanvasRenderingContext2D, x: number, y: number, phase: number, length: number): void {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = '#1c4a46';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i <= 28; i += 1) {
      const u = i / 28;
      const px = u * length;
      const py = Math.sin(phase + u * 7) * 8;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    const headX = length;
    const headY = Math.sin(phase + 7) * 8;
    ctx.fillStyle = '#163f3c';
    ctx.beginPath();
    ctx.ellipse(headX + 6, headY, 8, 4.5, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f3e6c4';
    ctx.beginPath();
    ctx.arc(headX + 9, headY - 1, 1.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  private drawVignette(ctx: CanvasRenderingContext2D): void {
    const g = ctx.createRadialGradient(
      this.viewW / 2,
      this.viewH / 2,
      Math.min(this.viewW, this.viewH) * 0.28,
      this.viewW / 2,
      this.viewH / 2,
      Math.max(this.viewW, this.viewH) * 0.72,
    );
    g.addColorStop(0, 'rgba(40, 24, 8, 0)');
    g.addColorStop(1, 'rgba(48, 30, 12, 0.28)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, this.viewW, this.viewH);
  }

  private drawFrame(ctx: CanvasRenderingContext2D): void {
    ctx.strokeStyle = 'rgba(42, 33, 24, 0.55)';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(12, 12, this.viewW - 24, this.viewH - 24);
    ctx.strokeStyle = 'rgba(166, 124, 61, 0.7)';
    ctx.strokeRect(16, 16, this.viewW - 32, this.viewH - 32);
  }
}
