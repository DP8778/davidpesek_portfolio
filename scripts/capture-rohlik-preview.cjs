// Render the real Rohlik page at 60 fps. Each moving frame has its own scroll
// position; increasing the old 8 fps video's output rate would only repeat frames.
const { chromium } = require('playwright');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const sharp = require('sharp');
const base = process.env.LENS_CAPTURE_URL || 'http://127.0.0.1:4102';
const output = path.resolve(__dirname, '../public/lens');
const fps = 60;
const smooth = t => t * t * t * (t * (t * 6 - 15) + 10);

(async () => {
  const frames = await fs.mkdtemp(path.join(os.tmpdir(), 'lens-preview-'));
  let browser;
  try {
    await fs.mkdir(output, { recursive: true });
    browser = await chromium.launch({
      ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}),
      ...(process.env.CHROMIUM_ARGS ? { args: JSON.parse(process.env.CHROMIUM_ARGS) } : {}),
      headless: true,
    });
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, locale: 'cs-CZ', reducedMotion: 'reduce' });
    const response = await page.goto(`${base}/cs-CZ/markets/rohlik`, { waitUntil: 'networkidle' });
    if (!response?.ok()) throw new Error(`Rohlik capture returned HTTP ${response?.status()}`);
    await page.evaluate(() => document.fonts.ready);
    await page.locator('#income-flow-heading').waitFor();
    await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; } *, *::before, *::after { animation: none !important; transition: none !important; caret-color: transparent !important; }' });
    const stops = await page.evaluate(() => {
      const top = id => {
        const element = document.getElementById(id);
        if (!element) throw new Error(`Missing capture section: ${id}`);
        return Math.max(0, window.scrollY + element.getBoundingClientRect().top - 88);
      };
      const debt = top('dluh');
      const owners = top('vlastnictvi');
      return [0, top('vykonnost'), debt, debt + (owners - debt) / 2, owners];
    });
    await page.evaluate(() => window.scrollTo(0, 0));
    const poster = await page.screenshot({ animations: 'disabled' });
    await sharp(poster).resize(1280, 800).webp({ quality: 90 }).toFile(path.join(output, 'rohlik-poster.webp'));
    const positions = [];
    const hold = (position, seconds) => { for (let i = 0; i < Math.round(seconds * fps); i++) positions.push(position); };
    const move = (from, to, seconds) => {
      const count = Math.round(seconds * fps);
      for (let i = 1; i <= count; i++) positions.push(from + (to - from) * smooth(i / count));
    };
    hold(0, 1.6);
    for (let i = 1; i < stops.length; i++) {
      move(stops[i - 1], stops[i], 2.3);
      hold(stops[i], 1.2);
    }
    // Return through the page, ending at the identical opening frame.
    move(stops.at(-1), 0, 4);
    let previousPosition;
    let previousFile;
    for (let i = 0; i < positions.length; i++) {
      const position = Math.round(positions[i]);
      const filename = path.join(frames, `frame-${String(i).padStart(4, '0')}.jpg`);
      if (position === previousPosition) {
        await fs.link(previousFile, filename);
      } else {
        await page.evaluate(y => window.scrollTo(0, y), position);
        // screenshot waits for the next painted frame, independent of capture speed.
        await page.screenshot({ path: filename, type: 'jpeg', quality: 92, animations: 'disabled' });
      }
      previousPosition = position;
      previousFile = filename;
      if (i % 180 === 0) console.log(`Captured ${i}/${positions.length} frames`);
    }
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(fps), '-i', path.join(frames, 'frame-%04d.jpg'), '-vf', 'scale=1280:800:flags=lanczos', '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', '24', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', path.join(output, 'rohlik-scroll.mp4')]);
    console.log(JSON.stringify({ url: page.url(), title: await page.title(), stops, frames: positions.length, fps, seconds: positions.length / fps, video: 'public/lens/rohlik-scroll.mp4' }));
  } finally {
    await browser?.close();
    await fs.rm(frames, { recursive: true, force: true });
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
