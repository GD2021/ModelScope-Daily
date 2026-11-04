const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'web');
const distDir = path.join(__dirname, 'dist');

console.log('[Build] Starting ModelScope-Daily Web Console build...');

if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

// Copy all files from web to dist
if (fs.existsSync(srcDir)) {
  const files = fs.readdirSync(srcDir);
  for (const file of files) {
    const srcPath = path.join(srcDir, file);
    const destPath = path.join(distDir, file);
    const stat = fs.statSync(srcPath);
    if (stat.isDirectory()) {
      fs.cpSync(srcPath, destPath, { recursive: true });
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
    console.log(`[Build] Copied ${file} -> dist/`);
  }
} else {
  console.error('[Build] web/ directory does not exist!');
  process.exit(1);
}

// Generate build metadata
const meta = {
  buildTime: new Date().toISOString(),
  version: 'v1.0.2',
  target: 'Cloudflare Pages',
  upstream: 'https://github.com/L0NE-6/ModelScope-Daily',
  repo: 'https://github.com/GD2021/ModelScope-Daily'
};

fs.writeFileSync(path.join(distDir, 'meta.json'), JSON.stringify(meta, null, 2));
console.log('[Build] Generated dist/meta.json');
console.log('[Build] Build completed successfully.');
