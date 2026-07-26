/* ============================================================
   FIDARMAHOON · IMAGE OPTIMIZATION SCRIPT
   Generates responsive image derivatives from /src/images/
   
   Usage: node scripts/optimize-images.js
   
   Requires: npm install sharp glob (run once)
   ============================================================ */

import sharp from 'sharp';
import { glob } from 'glob';
import { resolve, dirname, basename, extname, join } from 'path';
import { mkdir, stat } from 'fs/promises';
import { existsSync } from 'fs';

/* ─── CONFIGURATION ─────────────────────────────────── */

const SOURCE_DIR = 'src/images';
const OUTPUT_DIR = 'public/images';

// Three responsive widths
const SIZES = [
  { width: 640, suffix: 'sm' },    // Mobile
  { width: 1280, suffix: 'md' },   // Tablet / standard desktop
  { width: 1920, suffix: 'lg' },   // Large desktop / retina
];

// Format-specific quality settings
const QUALITY = {
  avif: 65,   // AVIF is so efficient that 65 looks great
  webp: 80,   // WebP at 80 is the luxury sweet spot
  jpg: 85,    // JPEG fallback at 85 — slightly higher
};

/* ─── TWILIGHT GRADE ────────────────────────────────────
   Apply the photographic treatment defined in Phase 5
   ──────────────────────────────────────────────────────── */

const applyTwilightGrade = (pipeline) =>
  pipeline
    .modulate({
      saturation: 0.85,  // -15%
      brightness: 0.97,  // Slightly darker
    })
    .gamma(1.02)         // Subtle gamma lift
    .sharpen({ sigma: 0.5 }); // Light sharpening for web rendering

/* ─── PROCESS A SINGLE SOURCE IMAGE ─────────────────── */

async function processImage(sourcePath) {
  const sourceName = basename(sourcePath, extname(sourcePath));
  const relativeDir = dirname(sourcePath).replace(SOURCE_DIR, '').replace(/^[\\/]/, '');
  const outputBase = join(OUTPUT_DIR, relativeDir);

  if (!existsSync(outputBase)) {
    await mkdir(outputBase, { recursive: true });
  }

  console.log(`\nProcessing: ${sourcePath}`);

  for (const { width, suffix } of SIZES) {
    for (const format of ['avif', 'webp', 'jpg']) {
      const outputPath = join(outputBase, `${sourceName}-${suffix}.${format}`);

      // Skip if output is newer than source (incremental builds)
      try {
        const sourceStats = await stat(sourcePath);
        const outputStats = await stat(outputPath);
        if (outputStats.mtimeMs > sourceStats.mtimeMs) {
          continue;
        }
      } catch {
        // Output doesn't exist yet — proceed
      }

      let pipeline = sharp(sourcePath).resize({
        width,
        withoutEnlargement: true,
        fit: 'inside',
      });

      pipeline = applyTwilightGrade(pipeline);

      if (format === 'avif') {
        pipeline = pipeline.avif({ quality: QUALITY.avif, effort: 6 });
      } else if (format === 'webp') {
        pipeline = pipeline.webp({ quality: QUALITY.webp });
      } else if (format === 'jpg') {
        pipeline = pipeline.jpeg({ quality: QUALITY.jpg, progressive: true });
      }

      await pipeline.toFile(outputPath);
      console.log(`  ✓ ${basename(outputPath)}`);
    }
  }

  // Also generate a LQIP (low-quality image placeholder) as base64
  const lqipBuffer = await sharp(sourcePath)
    .resize({ width: 20, fit: 'inside' })
    .blur(2)
    .jpeg({ quality: 50 })
    .toBuffer();

  const lqip = `data:image/jpeg;base64,${lqipBuffer.toString('base64')}`;
  console.log(`  ✓ LQIP generated (${lqipBuffer.length} bytes)`);
  // In a real pipeline, save LQIP strings to a manifest.json that the site reads
}

/* ─── MAIN ──────────────────────────────────────────────── */

async function main() {
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('  FidarMahoon · Image Optimization Pipeline');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  const sources = await glob(`${SOURCE_DIR}/**/*.{jpg,jpeg,png,tiff}`, {
    ignore: ['**/*-sm.*', '**/*-md.*', '**/*-lg.*'],
  });

  if (sources.length === 0) {
    console.log('No source images found in', SOURCE_DIR);
    console.log('Place high-resolution originals there and re-run.\n');
    return;
  }

  console.log(`Found ${sources.length} source image(s)\n`);

  const startTime = Date.now();
  for (const source of sources) {
    await processImage(source);
  }
  const duration = ((Date.now() - startTime) / 1000).toFixed(1);

  console.log(`\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
  console.log(`  Complete in ${duration}s`);
  console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`);
}

main().catch((err) => {
  console.error('Image optimization failed:', err);
  process.exit(1);
});
