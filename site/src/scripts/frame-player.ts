// Plays a rendered 3D clip, stored as numbered WebP frames (000.webp …), on a canvas, at a progress from 0 to 1.
// Ported from the prototype (scroll-test.html). Frames are kept as their compressed bytes and only those near the
// playhead are decoded: keeping every frame decoded cost ~6 GB after a full scroll and crashed tabs.
const PARALLEL = 6; // downloads in flight
const WINDOW = 8; // decoded frames kept either side of the playhead (~100 MB on desktop)
const DECODES = 4; // decodes in flight
const RETRY_MS = 2000;

export class FramePlayer {
  private readonly frames: (Blob | undefined)[];
  private bitmaps: (ImageBitmap | undefined)[];
  private readonly loading = new Set<number>();
  private readonly failed = new Set<number>();
  private readonly decoding = new Set<number>();
  private readonly ctx: CanvasRenderingContext2D;
  private drawn = -1;
  private target = 0;
  private sized = false;
  private started = false;

  constructor(private readonly canvas: HTMLCanvasElement, private readonly base: string, readonly count: number) {
    this.frames = new Array(count);
    this.bitmaps = new Array(count);
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D is not available');
    this.ctx = ctx;
  }

  /** Downloads every 8th frame first, so the whole clip can already scrub coarsely, then the frames nearest the playhead. */
  load() {
    if (this.started) return;
    this.started = true;
    const coarse = [...Array(this.count).keys()].filter(f => f % 8 === 0 || f === this.count - 1);
    let next = 0;
    const take = () => (next < coarse.length ? coarse[next++] : this.nearestMissing(this.target));
    for (let i = 0; i < PARALLEL; i++) void this.slot(take);
  }

  /** Shows the frame at progress p (0–1); the nearest decoded frame stands in until that one is ready.
   *  Returns true once that exact frame is on screen (or it failed to load), so callers know they can stop calling. */
  show(p: number) {
    const f = Math.round(Math.min(Math.max(p, 0), 1) * (this.count - 1));
    this.target = f;
    this.keepDecoded(f);
    const g = nearest(this.bitmaps, f, WINDOW);
    if (g >= 0 && g !== this.drawn) {
      this.ctx.drawImage(this.bitmaps[g]!, 0, 0);
      this.drawn = g;
    }
    return this.drawn === f || this.failed.has(f);
  }

  /** Frees the decoded frames, for when the scene is far off screen. The downloaded bytes stay. */
  release() {
    if (!this.bitmaps.some(Boolean)) return;
    this.bitmaps.forEach(b => b?.close());
    this.bitmaps = new Array(this.count);
    this.drawn = -1;
  }

  private async slot(take: () => number) {
    for (let f = take(); f >= 0; f = take()) {
      this.loading.add(f);
      await this.fetchFrame(f);
      this.loading.delete(f);
    }
  }

  // A failed frame is retried once under a new URL: right after a deploy the CDN can briefly answer 404, and that
  // answer is cached as long as the frames are. If the retry fails too, the nearest loaded frame stands in for it.
  private async fetchFrame(f: number, retry = false): Promise<void> {
    const url = `${this.base}/${String(f).padStart(3, '0')}.webp${retry ? '?retry' : ''}`;
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      this.frames[f] = await res.blob();
    } catch (err) {
      if (retry) {
        this.failed.add(f);
        console.warn(`Frame failed to load: ${url}`, err);
        return;
      }
      await new Promise(r => setTimeout(r, RETRY_MS));
      return this.fetchFrame(f, true);
    }
  }

  /** Missing frame nearest f, looking ahead before behind; -1 once the clip is complete. */
  private nearestMissing(f: number) {
    for (let d = 0; d < this.count; d++) {
      for (const g of [f + d, f - d]) {
        if (g >= 0 && g < this.count && !this.frames[g] && !this.loading.has(g) && !this.failed.has(g)) return g;
      }
    }
    return -1;
  }

  private keepDecoded(f: number) {
    this.bitmaps.forEach((b, g) => {
      if (b && Math.abs(g - f) > WINDOW) { b.close(); this.bitmaps[g] = undefined; }
    });
    for (let d = 0; d <= WINDOW; d++) {
      for (const g of [f + d, f - d]) {
        if (this.decoding.size >= DECODES) return;
        const blob = this.frames[g];
        if (!blob || this.bitmaps[g] || this.decoding.has(g)) continue;
        this.decoding.add(g);
        createImageBitmap(blob)
          .then(bmp => {
            if (!this.sized) { // every frame of a clip has one size; resizing clears the canvas
              Object.assign(this.canvas, { width: bmp.width, height: bmp.height });
              this.sized = true;
              this.drawn = -1;
            }
            if (Math.abs(g - this.target) > WINDOW) bmp.close();
            else this.bitmaps[g] = bmp;
          }, err => console.warn(`Frame ${g} of ${this.base} failed to decode`, err))
          .finally(() => this.decoding.delete(g));
      }
    }
  }
}

/** Index of the entry in arr closest to f within range, or -1. */
function nearest(arr: unknown[], f: number, range: number) {
  for (let d = 0; d <= range; d++) {
    if (arr[f - d]) return f - d;
    if (arr[f + d]) return f + d;
  }
  return -1;
}
