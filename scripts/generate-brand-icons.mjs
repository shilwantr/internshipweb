import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const publicDir = path.resolve('public');
const svgPath = path.join(publicDir, 'favicon.svg');
const svgBuffer = fs.readFileSync(svgPath);

const iconTargets = [
  { file: 'favicon-16x16.png', size: 16 },
  { file: 'favicon-32x32.png', size: 32 },
  { file: 'apple-touch-icon.png', size: 180 },
  { file: 'android-chrome-192x192.png', size: 192 },
  { file: 'android-chrome-512x512.png', size: 512 },
];

async function run() {
  for (const { file, size } of iconTargets) {
    await sharp(svgBuffer).resize(size, size).png().toFile(path.join(publicDir, file));
  }

  // Copy 32x32 PNG as legacy favicon.ico fallback
  await sharp(svgBuffer).resize(32, 32).png().toFile(path.join(publicDir, 'favicon.ico'));

  // Generate 1200x630 Open Graph banner for WhatsApp / LinkedIn / X link previews
  const ogSvg = `
  <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <rect width="1200" height="630" fill="#FFFDF7" />
    <rect x="36" y="36" width="1128" height="558" rx="24" fill="#FFE600" stroke="#111111" stroke-width="10" />
    <rect x="64" y="64" width="1072" height="502" rx="18" fill="#FFFDF7" stroke="#111111" stroke-width="6" />
    <rect x="104" y="106" width="520" height="48" rx="10" fill="#00D26A" stroke="#111111" stroke-width="4" />
    <text x="128" y="138" font-family="Arial, sans-serif" font-size="22" font-weight="900" fill="#111111">GOOGLE • VISA • JIO | IITD • NITK • NITP</text>
    <text x="104" y="255" font-family="Arial, sans-serif" font-size="64" font-weight="900" fill="#111111">Tech Internships,</text>
    <text x="104" y="335" font-family="Arial, sans-serif" font-size="64" font-weight="900" fill="#111111">1-on-1 Mentorship &amp; DSA</text>
    <text x="104" y="410" font-family="Arial, sans-serif" font-size="30" font-weight="700" fill="#374151">Verified Certificates • Mock Interviews • Resume Reviews • Blind 75 IDE</text>
    <rect x="104" y="458" width="380" height="64" rx="12" fill="#FF3B30" stroke="#111111" stroke-width="5" />
    <text x="136" y="500" font-family="Arial, sans-serif" font-size="28" font-weight="900" fill="#FFFFFF">ADDSTILL.IN · FROM ₹49 →</text>
  </svg>`;

  await sharp(Buffer.from(ogSvg)).png().toFile(path.join(publicDir, 'og-default.png'));

  console.log('Generated all favicons and public/og-default.png');
}

run();
