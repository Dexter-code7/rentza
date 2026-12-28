const fs = require('fs');
const path = require('path');

const srcDir = 'C:\\Users\\HP\\.gemini\\antigravity-ide\\brain\\0c7534cd-c94b-4675-96d4-6a725573cace';
const destDir = path.join(__dirname, 'public', 'images');

// Create destination directory
fs.mkdirSync(destDir, { recursive: true });

const files = [
  { src: 'hero_wedding_1781445348849.png', dest: 'hero.png' },
  { src: 'category_tents_1781445360930.png', dest: 'tents.png' },
  { src: 'category_furniture_1781445374920.png', dest: 'furniture.png' },
  { src: 'category_lighting_1781445387895.png', dest: 'lighting.png' },
];

files.forEach(({ src, dest }) => {
  const srcPath = path.join(srcDir, src);
  const destPath = path.join(destDir, dest);
  fs.copyFileSync(srcPath, destPath);
  console.log(`Copied ${src} -> ${destPath}`);
});

console.log('All images copied successfully!');
