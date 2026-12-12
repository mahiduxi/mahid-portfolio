#!/usr/bin/env node
/**
 * Media pipeline (needs ffmpeg + ffprobe installed locally; not run on Vercel).
 *
 *   npm run media
 *     Scans public/ for images and writes src/content/media.json with each image's
 *     width, height and a tiny blurred preview. Commit the JSON.
 *
 *   npm run media:loop -- <input-video> <slug>
 *     Turns any video into web-ready cover loops for a case study card:
 *     public/case-studies/<slug>/cover.mp4 (H.264) and cover.webm (VP9), 1280px wide,
 *     no audio, max 30fps, plus cover.jpg (first frame) if there isn't one yet.
 *     Then run `npm run media` again.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");
const manifestPath = path.join(root, "src/content/media.json");
const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const LOOP_TARGET_MB = 1.5;
const LOOP_LIMIT_MB = 3;

function run(cmd, args, options = {}) {
  return execFileSync(cmd, args, { stdio: ["ignore", "pipe", "pipe"], ...options });
}

function checkTools() {
  for (const tool of ["ffmpeg", "ffprobe"]) {
    try {
      run(tool, ["-version"]);
    } catch {
      console.error(
        `✖ ${tool} is not installed. Install it (e.g. "brew install ffmpeg") and retry.`,
      );
      process.exit(1);
    }
  }
}

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

function probeSize(file) {
  const out = run("ffprobe", [
    "-v",
    "error",
    "-select_streams",
    "v:0",
    "-show_entries",
    "stream=width,height",
    "-of",
    "json",
    file,
  ]).toString();
  const stream = JSON.parse(out).streams?.[0];
  if (!stream?.width || !stream?.height) throw new Error(`Could not read size of ${file}`);
  return { width: stream.width, height: stream.height };
}

function blurDataURL(file) {
  const png = run("ffmpeg", [
    "-v",
    "error",
    "-i",
    file,
    "-vf",
    "scale=16:-2:flags=area",
    "-frames:v",
    "1",
    "-f",
    "image2pipe",
    "-c:v",
    "png",
    "-",
  ]);
  return `data:image/png;base64,${png.toString("base64")}`;
}

function buildManifest() {
  const images = walk(publicDir)
    .filter((file) => IMAGE_EXT.has(path.extname(file).toLowerCase()))
    .sort();

  const manifest = {};
  for (const file of images) {
    const src = "/" + path.relative(publicDir, file).split(path.sep).join("/");
    manifest[src] = { ...probeSize(file), blurDataURL: blurDataURL(file) };
    console.log(`✓ ${src}  ${manifest[src].width}×${manifest[src].height}`);
  }

  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
  console.log(`\nWrote ${path.relative(root, manifestPath)} (${images.length} images).`);
}

function sizeMB(file) {
  return fs.statSync(file).size / 1024 / 1024;
}

function encodeLoop(input, slug) {
  if (!input || !slug) {
    console.error("Usage: npm run media:loop -- <input-video> <slug>");
    process.exit(1);
  }
  if (!fs.existsSync(input)) {
    console.error(`✖ ${input} not found.`);
    process.exit(1);
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    console.error("✖ slug must be lowercase words separated by dashes, e.g. grove-analytics.");
    process.exit(1);
  }

  const outDir = path.join(publicDir, "case-studies", slug);
  fs.mkdirSync(outDir, { recursive: true });
  const filter = "scale='min(1280,iw)':-2:flags=lanczos,fps='min(30,source_fps)'";
  const mp4 = path.join(outDir, "cover.mp4");
  const webm = path.join(outDir, "cover.webm");
  const poster = path.join(outDir, "cover.jpg");

  console.log("Encoding MP4 (H.264)…");
  run("ffmpeg", [
    "-y",
    "-v",
    "error",
    "-i",
    input,
    "-an",
    "-vf",
    filter,
    "-c:v",
    "libx264",
    "-preset",
    "slow",
    "-crf",
    "26",
    "-profile:v",
    "high",
    "-pix_fmt",
    "yuv420p",
    "-movflags",
    "+faststart",
    mp4,
  ]);

  console.log("Encoding WebM (VP9)…");
  run("ffmpeg", [
    "-y",
    "-v",
    "error",
    "-i",
    input,
    "-an",
    "-vf",
    filter,
    "-c:v",
    "libvpx-vp9",
    "-crf",
    "38",
    "-b:v",
    "0",
    "-row-mt",
    "1",
    "-deadline",
    "good",
    "-cpu-used",
    "2",
    webm,
  ]);

  if (!fs.existsSync(poster)) {
    console.log("Saving first frame as cover.jpg…");
    run("ffmpeg", [
      "-y",
      "-v",
      "error",
      "-i",
      input,
      "-vf",
      "scale='min(1280,iw)':-2",
      "-frames:v",
      "1",
      "-q:v",
      "3",
      poster,
    ]);
  }

  for (const file of [mp4, webm]) {
    const mb = sizeMB(file);
    const flag =
      mb > LOOP_LIMIT_MB
        ? "✖ over the 3 MB limit: shorten or simplify the clip"
        : mb > LOOP_TARGET_MB
          ? "⚠ above the 1.5 MB target"
          : "✓";
    console.log(`${flag}  ${path.relative(root, file)}  ${mb.toFixed(2)} MB`);
  }

  console.log(`
Add to the case study's frontmatter (cover:):
  video: "/case-studies/${slug}/cover.mp4"
  videoWebm: "/case-studies/${slug}/cover.webm"
Then run: npm run media`);
}

checkTools();
const [command, ...args] = process.argv.slice(2);
if (command === "loop") encodeLoop(...args);
else buildManifest();
