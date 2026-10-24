/**
 * npm run media
 * Exports the first 4 seconds of inputs/logo-animation.mp4 as muted 720p
 * WebM (VP9) and MP4 (H.264) to public/media/, each under 400 KB, for future
 * social or About page use. NOT referenced from any page.
 * Note: the source carries the retired gradient background and an AI-tool
 * watermark; see CONTENT-TODO.md before using these anywhere.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const src = path.join(root, 'inputs/logo-animation.mp4');
const outDir = path.join(root, 'public/media');
fs.mkdirSync(outDir, { recursive: true });
const LIMIT = 400 * 1024;
const common = ['-y', '-v', 'error', '-ss', '0', '-t', '4', '-i', src, '-an', '-vf', 'scale=-2:720,fps=24'];

const encode = (file, args) => {
  execFileSync('ffmpeg', [...common, ...args, path.join(outDir, file)]);
  return fs.statSync(path.join(outDir, file)).size;
};
// Lower the bitrate step by step until the file fits under the limit.
for (const [file, make] of [
  ['logo-animation-720p.webm', (kbps) => ['-c:v', 'libvpx-vp9', '-b:v', `${kbps}k`, '-maxrate', `${kbps}k`, '-bufsize', `${kbps * 2}k`, '-deadline', 'good', '-row-mt', '1']],
  ['logo-animation-720p.mp4', (kbps) => ['-c:v', 'libx264', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-b:v', `${kbps}k`, '-maxrate', `${kbps}k`, '-bufsize', `${kbps * 2}k`, '-preset', 'slow', '-movflags', '+faststart']],
]) {
  let kbps = 700, size;
  do { size = encode(file, make(kbps)); kbps -= 100; } while (size >= LIMIT && kbps > 100);
  console.log(`${file}: ${(size / 1024).toFixed(0)} KB ${size < LIMIT ? '(under 400 KB)' : '(OVER LIMIT)'}`);
  if (size >= LIMIT) process.exitCode = 1;
}

// Home hero video: inputs/hero-video.mov -> silent 720x1280 MP4 + WebM (used by HeroVideo.astro).
const heroSrc = path.join(root, 'inputs/hero-video.mov');
if (fs.existsSync(heroSrc)) {
  const heroDir = path.join(outDir, 'hero');
  fs.mkdirSync(heroDir, { recursive: true });
  const v = ['-y', '-v', 'error', '-i', heroSrc, '-an', '-vf', 'scale=720:1280:flags=lanczos,fps=30'];
  execFileSync('ffmpeg', [...v, '-c:v', 'libx264', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-crf', '30', '-preset', 'slow', '-movflags', '+faststart', path.join(heroDir, 'clinic-tour-720p.mp4')]);
  execFileSync('ffmpeg', [...v, '-c:v', 'libvpx-vp9', '-crf', '47', '-b:v', '0', '-row-mt', '1', '-deadline', 'good', '-cpu-used', '2', path.join(heroDir, 'clinic-tour-720p.webm')]);
  // Full-resolution portrait encode for screens 768 px and up (never cropped).
  const f = ['-y', '-v', 'error', '-i', heroSrc, '-an', '-vf', 'fps=30'];
  execFileSync('ffmpeg', [...f, '-c:v', 'libx264', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-crf', '29', '-preset', 'slower', '-tune', 'film', '-movflags', '+faststart', path.join(heroDir, 'clinic-tour-1080p.mp4')]);
  execFileSync('ffmpeg', [...f, '-c:v', 'libvpx-vp9', '-crf', '44', '-b:v', '0', '-row-mt', '1', '-deadline', 'good', '-cpu-used', '1', path.join(heroDir, 'clinic-tour-1080p.webm')]);
  for (const f of fs.readdirSync(heroDir)) console.log(`hero/${f}: ${(fs.statSync(path.join(heroDir, f)).size / 1024 / 1024).toFixed(1)} MB`);
}
