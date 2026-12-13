/**
 * Builds the web logo assets from the supplied artwork (brand/lokaa-logo-original.jpg).
 *
 * The artwork is NOT redrawn. Each part of the logo is cropped from the
 * original, upscaled 4x (Lanczos), lightly smoothed, then converted to a
 * crisp anti-aliased alpha mask. That removes the white background and
 * JPEG noise and keeps the exact letterforms. Output is in the sampled
 * brand forest and in ivory.
 *
 *   node scripts/process-logo.cjs
 *
 * Replace these files with a vector (SVG) logo when one becomes available.
 */
const sharp = require("sharp");

const SRC = "brand/lokaa-logo-original.jpg";
const SCALE = 4;
const IVORY = [247, 244, 237];

(async () => {
  const { data, info } = await sharp(SRC).raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, C = info.channels;
  const lum = (i) => 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];

  // Brand colour = average of the darkest pixels.
  let s = [0, 0, 0], n = 0;
  for (let i = 0; i < W * H; i++) {
    const o = i * C;
    if (data[o] + data[o + 1] + data[o + 2] < 140) { s[0] += data[o]; s[1] += data[o + 1]; s[2] += data[o + 2]; n++; }
  }
  const FOREST = s.map((v) => Math.round(v / n));
  console.log("brand colour #" + FOREST.map((v) => v.toString(16).padStart(2, "0")).join(""));

  const bbox = (y0, y1) => {
    let x0 = W, x1 = 0, t = H, b = 0;
    for (let y = y0; y <= y1; y++) for (let x = 0; x < W; x++) {
      if (lum((y * W + x) * C) < 200) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); t = Math.min(t, y); b = Math.max(b, y); }
    }
    const pad = 6;
    return { left: x0 - pad, top: t - pad, width: x1 - x0 + 1 + pad * 2, height: b - t + 1 + pad * 2 };
  };

  // Monogram and wordmark are separated by a clear horizontal gap (~row 585).
  const parts = { logo: bbox(0, H - 1), monogram: bbox(0, 585), wordmark: bbox(586, H - 1) };
  const dims = {};

  for (const [name, region] of Object.entries(parts)) {
    const up = await sharp(SRC)
      .extract(region)
      .greyscale()
      .resize(region.width * SCALE, region.height * SCALE, { kernel: "lanczos3" })
      .blur(1.4)
      .raw()
      .toBuffer({ resolveWithObject: true });
    const w = up.info.width, h = up.info.height;

    for (const [suffix, colour] of [["", FOREST], ["-ivory", IVORY]]) {
      const out = Buffer.alloc(w * h * 4);
      for (let i = 0; i < w * h; i++) {
        const t = Math.min(1, Math.max(0, (165 - up.data[i]) / 40));
        const a = t * t * (3 - 2 * t); // smoothstep edge
        out[i * 4] = colour[0]; out[i * 4 + 1] = colour[1]; out[i * 4 + 2] = colour[2];
        out[i * 4 + 3] = Math.round(a * 255);
      }
      const file = `public/brand/lokaa-${name}${suffix}.png`;
      await sharp(out, { raw: { width: w, height: h, channels: 4 } }).png({ compressionLevel: 9, palette: false }).toFile(file);
    }
    dims[name] = [w, h];
  }
  console.log("dimensions (update src/components/brand/Logo.tsx if changed):", dims);

  // Favicons
  const mono = (h) => sharp("public/brand/lokaa-monogram.png").resize({ height: h }).toBuffer();
  const bg = { r: IVORY[0], g: IVORY[1], b: IVORY[2], alpha: 1 };
  await sharp({ create: { width: 512, height: 512, channels: 4, background: bg } })
    .composite([{ input: await mono(400), gravity: "center" }]).png().toFile("src/app/icon.png");
  await sharp({ create: { width: 180, height: 180, channels: 4, background: bg } })
    .composite([{ input: await mono(140), gravity: "center" }]).png().toFile("src/app/apple-icon.png");

  // Open Graph image: ivory logo centred on deep forest.
  const og = await sharp("public/brand/lokaa-logo-ivory.png").resize({ height: 330 }).toBuffer();
  await sharp({ create: { width: 1200, height: 630, channels: 4, background: { r: 6, g: 42, b: 41, alpha: 1 } } })
    .composite([{ input: og, gravity: "center" }]).png().toFile("src/app/opengraph-image.png");

  console.log("done");
})();
