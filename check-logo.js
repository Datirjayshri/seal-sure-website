#!/usr/bin/env node

/**
 * Script to verify SealSure logo file is in place
 * Run: node check-logo.js
 */

const fs = require('fs');
const path = require('path');

const logoPath = path.join(__dirname, 'public/assets/logos/sealsure-logo.png');
const logoDirPath = path.join(__dirname, 'public/assets/logos');

console.log('\n🔍 Checking SealSure Logo Setup...\n');

// Check directory
if (!fs.existsSync(logoDirPath)) {
  console.log(`📁 Creating directory: ${logoDirPath}`);
  fs.mkdirSync(logoDirPath, { recursive: true });
}

// Check logo file
if (fs.existsSync(logoPath)) {
  const stats = fs.statSync(logoPath);
  console.log(`✅ Logo file found: ${logoPath}`);
  console.log(`   Size: ${(stats.size / 1024).toFixed(2)} KB`);
  console.log(`   Modified: ${stats.mtime.toLocaleString()}`);
} else {
  console.log(`❌ Logo file NOT found: ${logoPath}`);
  console.log(`\n📋 To fix this:`);
  console.log(`   1. Save your SealSure logo image as: sealsure-logo.png`);
  console.log(`   2. Place it in: ${logoDirPath}`);
  console.log(`   3. The image should be PNG format with transparent background`);
  process.exit(1);
}

console.log(`\n✅ Logo setup is complete!\n`);
