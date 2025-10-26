// Node.js script to copy energy-solutions.jpg to power-quality-solutions.jpg
const fs = require('fs');
const path = require('path');

const sourcePath = path.join(__dirname, 'public', 'images', 'services', 'energy-solutions.jpg');
const destPath = path.join(__dirname, 'public', 'images', 'services', 'power-quality-solutions.jpg');

try {
  fs.copyFileSync(sourcePath, destPath);
  console.log('power-quality-solutions.jpg has been created successfully!');
} catch (error) {
  console.error('Error copying file:', error.message);
}
