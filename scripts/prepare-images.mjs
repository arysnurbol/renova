// Режет коллажи из images/ на пары до/после для слайдера и готовит логотип.
// Запуск: npm run images. Рамки — доли исходника: [x0, y0, x1, y1].
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const WORKS = [
  { src: "19-27", slug: "tufted-sofa-armchair-green", before: [0, 0, 1, 0.4], after: [0, 0.46, 1, 0.97] },
  { src: "19-09", slug: "white-sofa-wood-arms", before: [0.235, 0, 0.83, 0.43], after: [0.03, 0.57, 0.97, 0.96] },
  { src: "19-31", slug: "carved-sofa-set", before: [0, 0.12, 1, 0.49], after: [0.02, 0.59, 0.98, 0.98] },
  { src: "19-26", slug: "cream-sofa-set", before: [0, 0.1, 1, 0.485], after: [0, 0.585, 1, 0.985] },
  { src: "19-17", slug: "corner-sofa-beige", before: [0.03, 0.03, 0.97, 0.42], after: [0.03, 0.57, 0.97, 0.92] },
  { src: "19-41", slug: "dining-chairs", before: [0.2, 0, 1, 0.395], after: [0.2, 0.405, 1, 1] },
  { src: "19-16", slug: "sofa-blue-velour", before: [0.03, 0.02, 0.97, 0.43], after: [0.03, 0.565, 0.97, 0.9] },
  { src: "19-23", slug: "benches-commercial", before: [0, 0.03, 0.82, 0.49], after: [0.02, 0.66, 0.98, 0.985] },
  { src: "19-30", slug: "corner-sofa-blue", before: [0.02, 0.12, 0.98, 0.49], after: [0.02, 0.625, 0.98, 0.985] },
  { src: "19-39", slug: "large-corner-sofa", before: [0, 0.13, 1, 0.49], after: [0, 0.62, 1, 0.99] },
  { src: "19-19", slug: "sofa-brown-wood-arms", before: [0.03, 0.03, 0.97, 0.43], after: [0.03, 0.565, 0.97, 0.92] },
  { src: "19-25", slug: "long-sofa-beige", before: [0.02, 0.07, 0.98, 0.49], after: [0.02, 0.585, 0.98, 0.98] },
  { src: "19-35", slug: "sofa-orange", before: [0.03, 0.01, 0.97, 0.49], after: [0.03, 0.51, 0.97, 0.99] },
  { src: "19-37", slug: "sofa-light-tufted", before: [0, 0.1, 1, 0.49], after: [0, 0.6, 1, 0.985] },
  { src: "19-43", slug: "corner-sofa-grey", before: [0.03, 0.01, 0.97, 0.6], after: [0.03, 0.62, 0.97, 0.98] },
  { src: "19-20", slug: "leather-sofa-blue", before: [0.03, 0.03, 0.97, 0.43], after: [0.03, 0.565, 0.97, 0.92] },
  { src: "19-22", slug: "leather-sofa-ivory", before: [0.03, 0.01, 0.97, 0.38], after: [0.03, 0.56, 0.97, 0.895] },
  { src: "19-40", slug: "sofa-cream", before: [0, 0.01, 0.8, 0.42], after: [0.03, 0.54, 0.76, 0.97] },
  { src: "19-38", slug: "sofa-seat-tufted", before: [0, 0, 1, 0.54], after: [0, 0.56, 1, 0.99] },
  { src: "19-44", slug: "headboard-tan", before: [0, 0.07, 1, 0.49], after: [0, 0.575, 1, 0.99] },
  { src: "19-33", slug: "headboard-beige", before: [0.02, 0.09, 0.98, 0.39], after: [0.02, 0.47, 0.98, 0.99] },
  { src: "19-46", slug: "booth-dark-leather", before: [0.02, 0.01, 0.98, 0.49], after: [0.02, 0.61, 0.98, 0.99] },
];

const input = (id) => `images/photo_2026-11-04_14-${id}.jpg`;

async function crop(file, box, out) {
  const { width, height } = await sharp(file).metadata();
  const left = Math.round(box[0] * width);
  const top = Math.round(box[1] * height);
  await sharp(file)
    .extract({ left, top, width: Math.round(box[2] * width) - left, height: Math.round(box[3] * height) - top })
    .resize(1000, 667, { fit: "cover" })
    .webp({ quality: 80 })
    .toFile(out);
}

await mkdir("public/works", { recursive: true });
await mkdir("public/brand", { recursive: true });

for (const work of WORKS) {
  await crop(input(work.src), work.before, `public/works/${work.slug}-before.webp`);
  await crop(input(work.src), work.after, `public/works/${work.slug}-after.webp`);
}

// Логотип: wordmark для шапки и полная версия для подвала и JSON-LD.
const logo = input("19-52");
const wordmark = await sharp(logo).extract({ left: 90, top: 690, width: 1074, height: 250 }).png().toBuffer();
await sharp(wordmark).trim({ threshold: 30 }).png().toFile("public/brand/wordmark.png");
await sharp(logo).trim({ threshold: 30 }).resize(640).png({ quality: 90 }).toFile("public/brand/logo.png");
await sharp(logo).resize(512, 512).png().toFile("src/app/icon.png");
// Open Graph 1200×630: логотип на чёрном.
const ogLogo = await sharp(logo).trim({ threshold: 30 }).resize({ height: 560 }).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#000" } })
  .composite([{ input: ogLogo, gravity: "center" }])
  .jpeg({ quality: 85 })
  .toFile("public/brand/og.jpg");
