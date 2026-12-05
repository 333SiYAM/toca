import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const files = [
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
  'src/components/DestinationVisual.tsx'
];

for (const rel of files) {
  const p = path.resolve(rootDir, rel);
  if (!fs.existsSync(p)) continue;
  let code = fs.readFileSync(p, 'utf8');

  // Headings that became text-white
  code = code.replace(/<h([1-6])([^>]*?)text-white([^>]*?)>/g, '<h$1$2text-[#1D2A22]$3>');
  
  // Body text that became text-white/XX
  code = code.replace(/text-white\/90/g, 'text-[#26382E]');
  code = code.replace(/text-white\/80/g, 'text-[#3E5246]');
  code = code.replace(/text-white\/70/g, 'text-[#3E5246]');
  code = code.replace(/text-white\/60/g, 'text-[#566D60]');
  code = code.replace(/text-white\/50/g, 'text-[#6B7B71]');
  code = code.replace(/text-white\/40/g, 'text-[#8E9C93]');
  code = code.replace(/text-white\/30/g, 'text-[#CBD8CE]');

  // Fix button styles in category & division selectors
  code = code.replace(/bg-white text-[#3E5246] hover:bg-\[#F2EFE9\] border-\[#E8E3D7\]/g, 'bg-white text-[#6B7B71] hover:text-[#1D2A22] hover:bg-[#F2EFE9] border-[#E8E3D7]');
  code = code.replace(/bg-\[#2A523D\] hover:bg-\[#234533\] text-white border-emerald-800/g, 'bg-[#2A523D] text-[#F8F6F0] border-[#2A523D] shadow-xs');
  code = code.replace(/bg-\[#2A523D\] hover:bg-\[#234533\] text-white font-medium/g, 'bg-[#2A523D] hover:bg-[#234533] text-[#F8F6F0] font-medium');

  // Fix card titles
  code = code.replace(/text-xl sm:text-2xl font-bold text-white/g, 'text-xl sm:text-2xl font-bold text-[#1D2A22]');
  code = code.replace(/text-base sm:text-lg font-bold text-white/g, 'text-base sm:text-lg font-bold text-[#1D2A22]');
  code = code.replace(/text-lg font-bold text-white/g, 'text-lg font-bold text-[#1D2A22]');
  code = code.replace(/text-base font-bold text-white/g, 'text-base font-bold text-[#1D2A22]');

  fs.writeFileSync(p, code, 'utf8');
  console.log(`Cleaned up text contrast in ${rel}`);
}
