// Capture the real Rohlik research page for the portfolio project preview.
const { chromium } = require('playwright');
const fs = require('node:fs/promises');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const base = process.env.LENS_CAPTURE_URL || 'http://127.0.0.1:4102';
const output = path.resolve(__dirname, '../public/lens/rohlik-preview');

(async () => {
  await fs.mkdir(output, { recursive: true });
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, locale: 'cs-CZ', reducedMotion: 'reduce' });
    await page.goto(`${base}/cs-CZ/markets/rohlik`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.locator('#financial-view').waitFor();
    const sections = await page.evaluate(() => {
      const top = element => Math.max(0, window.scrollY + element.getBoundingClientRect().top - 96);
      const ids = ['financial-view', 'vykonnost', 'dluh', 'vlastnictvi'];
      return ids.map(id => top(document.getElementById(id)));
    });
    // Pauses and gradual movement give the viewer enough time to read each section.
    const stops = [0, sections[0] + 240, sections[0] + 590, sections[1] + 160, sections[1] + 680, sections[2] + 100, sections[2] + 650, sections[3] + 160];
    const frames = [];
    for (let i = 0; i < stops.length; i++) {
      const from = stops[i];
      const to = stops[i + 1];
      frames.push(from, from);
      if (to !== undefined) for (let step = 1; step <= 7; step++) {
        const t = step / 7;
        const eased = t * t * (3 - 2 * t);
        frames.push(from + (to - from) * eased);
      }
    }
    for (let i = 0; i < frames.length; i++) {
      await page.evaluate(y => window.scrollTo(0, y), frames[i]);
      await page.screenshot({ path: path.join(output, `frame-${String(i).padStart(3, '0')}.png`), animations: 'disabled' });
    }
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '8', '-i', path.join(output, 'frame-%03d.png'), '-vf', 'scale=1152:-2', '-c:v', 'libx264', '-preset', 'slow', '-crf', '25', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', path.resolve(output, '../rohlik-scroll.mp4')]);
    await fs.copyFile(path.join(output, 'frame-000.png'), path.resolve(output, '../rohlik-poster.png'));
    await Promise.all(frames.map((_, i) => fs.unlink(path.join(output, `frame-${String(i).padStart(3, '0')}.png`))));
    console.log(JSON.stringify({ url: page.url(), title: await page.title(), sections, frames: frames.length, video: 'public/lens/rohlik-scroll.mp4' }));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
