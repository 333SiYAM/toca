import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const filesToUpdate = [
  'src/tabs/ExploreTab.tsx',
  'src/tabs/SavedTab.tsx',
  'src/tabs/TripsTab.tsx',
  'src/tabs/MapTab.tsx',
  'src/tabs/ProfileTab.tsx',
  'src/components/DestinationDetailModal.tsx',
  'src/components/LoginModal.tsx',
  'src/components/WeatherSafetyModal.tsx',
  'src/components/AiChatbotModal.tsx',
  'src/components/OnboardingModal.tsx',
  'src/components/VideoReelModal.tsx',
  'src/components/DestinationVisual.tsx'
];

for (const relPath of filesToUpdate) {
  const filePath = path.resolve(rootDir, relPath);
  if (!fs.existsSync(filePath)) continue;

  let content = fs.readFileSync(filePath, 'utf8');

  // 1. Text colors: Replace harsh white text with organic deep slate
  // But preserve white text inside dark buttons or hero overlays
  content = content.replace(/text-stone-900|text-zinc-900/g, 'text-[#1D2A22]');
  content = content.replace(/text-stone-800|text-zinc-800/g, 'text-[#26382E]');
  content = content.replace(/text-stone-700|text-zinc-700/g, 'text-[#3E5246]');
  content = content.replace(/text-stone-600|text-zinc-600/g, 'text-[#566D60]');
  content = content.replace(/text-stone-500|text-zinc-500/g, 'text-[#6B7B71]');
  content = content.replace(/text-stone-400|text-zinc-400/g, 'text-[#8E9C93]');
  content = content.replace(/text-stone-300|text-zinc-300/g, 'text-[#CBD8CE]');

  // 2. Borders: Replace dark borders with soft organic warm stone
  content = content.replace(/border-white\/\[0\.0[5-9]\]|border-white\/\[0\.1[0-2]?\]/g, 'border-[#E8E3D7]');
  content = content.replace(/border-stone-200|border-stone-300/g, 'border-[#E8E3D7]');
  content = content.replace(/border-stone-100/g, 'border-[#F0ECE2]');

  // 3. Backgrounds: Clean warm white surfaces with soft organic borders
  content = content.replace(/bg-white\/\[0\.0[3-8]\]/g, 'bg-white');
  content = content.replace(/bg-white\/\[0\.1\]/g, 'bg-[#F2EFE9]');
  content = content.replace(/bg-\[#0C1A14\]\/95/g, 'bg-[#FAF8F3]');
  content = content.replace(/bg-\[#0C1F17\]\/90/g, 'bg-[#2A523D]');
  content = content.replace(/bg-\[#060F0B\]/g, 'bg-[#F8F6F0]');

  // 4. Emerald/Teal accents -> Organic Forest & Soft Sage Wash
  content = content.replace(/text-emerald-800|text-emerald-700|text-emerald-600|text-emerald-500|text-emerald-400|text-emerald-300/g, 'text-[#2A523D]');
  content = content.replace(/bg-emerald-500\/100\/20|bg-emerald-500\/25|bg-emerald-500\/20|bg-emerald-500\/15|bg-emerald-500\/10|bg-emerald-50/g, 'bg-[#E5EDE7]');
  content = content.replace(/bg-emerald-100/g, 'bg-[#E5EDE7]');
  content = content.replace(/border-emerald-500\/30|border-emerald-500\/20|border-emerald-500\/15|border-emerald-200|border-emerald-100/g, 'border-[#CBD8CE]');
  content = content.replace(/bg-emerald-800|bg-emerald-700|bg-emerald-600/g, 'bg-[#2A523D] hover:bg-[#234533]');

  // 5. Terracotta warm highlights
  content = content.replace(/text-rose-600|text-rose-500/g, 'text-[#C86B4F]');
  content = content.replace(/bg-rose-500\/10|bg-rose-50/g, 'bg-[#F7EBE7]');
  content = content.replace(/border-rose-500\/20|border-rose-200/g, 'border-[#EDD4CC]');

  // 6. Rounded corners: Upgrade to generous organic rounding
  content = content.replace(/rounded-xl/g, 'rounded-2xl');
  content = content.replace(/rounded-2xl sm:rounded-3xl/g, 'rounded-3xl');
  content = content.replace(/rounded-2xl/g, 'rounded-3xl');

  // 7. Shadows: Soften heavy shadows to serene organic diffusion
  content = content.replace(/shadow-2xl shadow-black\/[0-9]+/g, 'shadow-xl shadow-[#2A523D]/5');
  content = content.replace(/shadow-lg shadow-black\/20/g, 'shadow-sm shadow-[#2A523D]/4');

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Updated ${relPath} to Eco-Calm Organic Minimal`);
}

console.log('Batch theme update complete!');
