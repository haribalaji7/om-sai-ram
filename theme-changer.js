import fs from 'fs';
import path from 'path';

const SRC_DIR = path.join(process.cwd(), 'src');

const replacements = [
  // Hex Colors
  { from: /#c46a35/g, to: '#3B82F6' }, // Primary Sapphire
  { from: /#e8a065/g, to: '#06B6D4' }, // Cyan
  { from: /#d87a42/g, to: '#60A5FA' }, // Lighter blue hover

  // RGBA values
  { from: /196,106,53/g, to: '59,130,246' }, // 3B82F6 in RGB
  { from: /140,70,25/g, to: '37,99,235' }, // Darker Sapphire

  // Background colors
  { from: /#0a0a0f/g, to: '#020617' }, // main bg
  { from: /#111118/g, to: '#0B1120' }, // subtle bg
  { from: /#050508/g, to: '#010409' }, // dark bg
  { from: /#0d0d14/g, to: '#0B1120' }, // stats gradient bottom
  { from: /#080610/g, to: '#040816' }, // testimonials bg edge
  { from: /#0f0a18/g, to: '#0B1221' }, // testimonials bg center
];

function processDirectory(dir) {
  const files = fs.readdirSync(dir);

  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.jsx') || fullPath.endsWith('.css')) {
      let content = fs.readFileSync(fullPath, 'utf-8');
      let changed = false;

      for (const r of replacements) {
        if (content.match(r.from)) {
          content = content.replace(r.from, r.to);
          changed = true;
        }
      }

      if (changed) {
        fs.writeFileSync(fullPath, content, 'utf-8');
        console.log('Updated:', fullPath);
      }
    }
  }
}

processDirectory(SRC_DIR);
console.log('Theme change complete!');
