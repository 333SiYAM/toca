import fs from 'fs';
import path from 'path';

function walk(dir) {
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) {
      if (item.name !== 'node_modules' && item.name !== '.git') walk(full);
    } else if (item.name.endsWith('.tsx') || item.name.endsWith('.ts')) {
      let content = fs.readFileSync(full, 'utf8');
      const original = content;
      // remove duplicate/stacked hovers
      content = content.replace(/hover:bg-\[#234533\]\s+hover:bg-\S+/g, 'hover:bg-[#234533]');
      content = content.replace(/hover:bg-\[#2A523D\]\s+hover:bg-\[#234533\]/g, '');
      content = content.replace(/bg-\[#2A523D\]\s+hover:bg-\[#234533\]\s+hover:bg-\S+/g, 'bg-[#2A523D] hover:bg-[#234533]');
      if (content !== original) {
        fs.writeFileSync(full, content, 'utf8');
        console.log('Cleaned hovers in:', full);
      }
    }
  }
}

walk('./src');
console.log('Hover cleanup complete.');
