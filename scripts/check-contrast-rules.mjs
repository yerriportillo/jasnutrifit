#!/usr/bin/env node

/**
 * Contrast Rules Checker
 *
 * Enforces design system rules:
 * 1. Never white text on white background
 * 2. Never dark text on colored backgrounds
 *
 * Usage:
 *   node scripts/check-contrast-rules.mjs          # Check only
 *   node scripts/check-contrast-rules.mjs --fix    # Auto-fix violations
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuration
const PAGES_DIR = path.join(__dirname, '..', 'app', '[locale]');
const COMPONENTS_DIR = path.join(__dirname, '..', 'components');

const shouldFix = process.argv.includes('--fix');

// Color patterns
const LIGHT_BACKGROUNDS = [
  'bg-white',
  'bg-\\[var\\(--color-bg-primary\\)\\]',
  'bg-\\[var\\(--color-bg-secondary\\)\\]',
];

const COLORED_BACKGROUNDS = [
  'gradient-brand',
  'gradient-nutrition',
  'gradient-sports',
  'bg-\\[var\\(--color-brand-primary\\)\\]',
  'bg-\\[var\\(--color-nutrition-primary\\)\\]',
  'bg-blue-',
  'bg-orange-',
  'bg-green-',
  'bg-red-',
  'bg-purple-',
  'bg-gradient-',
  'hero-gradient-',
];

const DARK_TEXT_PATTERNS = [
  'text-gray-',
  'text-black',
  'text-\\[var\\(--color-text-primary\\)\\]',
  'text-\\[var\\(--color-text-secondary\\)\\]',
  'text-slate-',
  'text-neutral-9',
];

const WHITE_TEXT_PATTERNS = [
  'text-white',
];

// Violation tracking
const violations = [];

/**
 * Get all TypeScript/TSX files recursively
 */
function getTsxFiles(dir, files = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      getTsxFiles(fullPath, files);
    } else if (entry.isFile() && /\.(tsx|ts)$/.test(entry.name)) {
      files.push(fullPath);
    }
  }

  return files;
}

/**
 * Check if text has dark color classes
 */
function hasDarkText(text) {
  return DARK_TEXT_PATTERNS.some(pattern =>
    new RegExp(pattern).test(text)
  );
}

/**
 * Check if text has white color
 */
function hasWhiteText(text) {
  return WHITE_TEXT_PATTERNS.some(pattern =>
    new RegExp(pattern).test(text)
  );
}

/**
 * Check if element has colored background
 */
function hasColoredBackground(text) {
  return COLORED_BACKGROUNDS.some(pattern =>
    new RegExp(pattern).test(text)
  );
}

/**
 * Check if element has light background
 */
function hasLightBackground(text) {
  return LIGHT_BACKGROUNDS.some(pattern =>
    new RegExp(pattern).test(text)
  );
}

/**
 * Detect Section components and their variants
 */
function checkSectionComponents(content, filePath) {
  // Match <Section variant="gradient-*" or colored backgrounds
  const sectionRegex = /<Section[^>]*variant=["'](gradient-brand|gradient-nutrition|gradient-sports|colored)["'][^>]*>/g;
  const matches = content.matchAll(sectionRegex);

  for (const match of matches) {
    const line = content.substring(0, match.index).split('\n').length;
    const sectionTag = match[0];

    // Find the closing tag
    const startIndex = match.index;
    let depth = 1;
    let endIndex = startIndex + sectionTag.length;

    while (depth > 0 && endIndex < content.length) {
      if (content.substring(endIndex, endIndex + 9) === '</Section') {
        depth--;
        if (depth === 0) break;
      } else if (content.substring(endIndex, endIndex + 8) === '<Section') {
        depth++;
      }
      endIndex++;
    }

    const sectionContent = content.substring(startIndex, endIndex);

    // Check for dark text directly in section (not in cards)
    checkColoredSectionText(sectionContent, filePath, line, match[1]);
  }
}

/**
 * Check text color in colored sections
 */
function checkColoredSectionText(sectionContent, filePath, line, variant) {
  // Look for text elements that aren't inside Card components
  const textRegex = /<(h[1-6]|p|span|div)[^>]*className=["']([^"']*)["'][^>]*>/g;
  const matches = sectionContent.matchAll(textRegex);

  for (const match of matches) {
    const tag = match[1];
    const className = match[2];

    // Skip if inside a Card component (approximate check)
    const beforeText = sectionContent.substring(0, match.index);
    const openCards = (beforeText.match(/<Card/g) || []).length;
    const closeCards = (beforeText.match(/<\/Card/g) || []).length;
    const insideCard = openCards > closeCards;

    if (insideCard) continue;

    // Section-level text on gradient should be white
    if (hasDarkText(className) && !hasWhiteText(className)) {
      violations.push({
        file: filePath,
        line,
        type: 'DARK_TEXT_ON_COLORED',
        message: `Dark text on ${variant} section. Section-level text must be white.`,
        element: `<${tag}>`,
        className,
        fix: className.replace(/text-\[var\(--color-text-[^\]]+\)\]/g, 'text-white')
                       .replace(/text-(gray|black|slate|neutral)-\d+/g, 'text-white'),
      });
    }
  }
}

/**
 * Check for plain section tags with colored backgrounds
 */
function checkPlainSections(content, filePath) {
  // Match <section> tags with colored backgrounds (not using Section component)
  const sectionRegex = /<section[^>]*className=["']([^"']*)["'][^>]*>/g;
  const matches = content.matchAll(sectionRegex);

  for (const match of matches) {
    const className = match[1];
    const line = content.substring(0, match.index).split('\n').length;

    if (hasColoredBackground(className)) {
      violations.push({
        file: filePath,
        line,
        type: 'PLAIN_SECTION_WITH_GRADIENT',
        message: `Using <section> tag with gradient. Should use <Section variant="..."> component.`,
        element: '<section>',
        className,
        fix: null, // Manual fix required
      });
    }
  }
}

/**
 * Check for white text on light backgrounds
 */
function checkWhiteOnLight(content, filePath) {
  // Match elements with both white text and light background
  const elementRegex = /<(div|section|span|p|h[1-6])[^>]*className=["']([^"']*)["'][^>]*>/g;
  const matches = content.matchAll(elementRegex);

  for (const match of matches) {
    const tag = match[1];
    const className = match[2];
    const line = content.substring(0, match.index).split('\n').length;

    if (hasWhiteText(className) && hasLightBackground(className)) {
      violations.push({
        file: filePath,
        line,
        type: 'WHITE_TEXT_ON_LIGHT',
        message: `White text on light background. Text will be invisible.`,
        element: `<${tag}>`,
        className,
        fix: className.replace(/text-white/g, 'text-[var(--color-text-primary)]'),
      });
    }
  }
}

/**
 * Check a single file
 */
function checkFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');

  checkSectionComponents(content, filePath);
  checkPlainSections(content, filePath);
  checkWhiteOnLight(content, filePath);
}

/**
 * Apply fixes to a file
 */
function applyFixes(filePath, fileViolations) {
  let content = fs.readFileSync(filePath, 'utf-8');
  let modified = false;

  // Sort violations by line number (descending) to avoid offset issues
  const sortedViolations = fileViolations
    .filter(v => v.fix)
    .sort((a, b) => b.line - a.line);

  for (const violation of sortedViolations) {
    // Simple string replacement
    if (content.includes(violation.className)) {
      content = content.replace(violation.className, violation.fix);
      modified = true;
    }
  }

  if (modified) {
    fs.writeFileSync(filePath, content, 'utf-8');
    return true;
  }

  return false;
}

/**
 * Print results
 */
function printResults() {
  console.log('\n🔍 Contrast Rules Check Results\n');
  console.log('================================\n');

  if (violations.length === 0) {
    console.log('✅ No violations found! All contrast rules are followed.\n');
    return;
  }

  console.log(`❌ Found ${violations.length} violation(s):\n`);

  // Group by file
  const byFile = {};
  for (const violation of violations) {
    const relativePath = path.relative(process.cwd(), violation.file);
    if (!byFile[relativePath]) {
      byFile[relativePath] = [];
    }
    byFile[relativePath].push(violation);
  }

  // Print by file
  for (const [file, fileViolations] of Object.entries(byFile)) {
    console.log(`\n📄 ${file}`);
    console.log('─'.repeat(60));

    for (const v of fileViolations) {
      console.log(`\nLine ${v.line}: ${v.type}`);
      console.log(`  Message: ${v.message}`);
      console.log(`  Element: ${v.element}`);
      console.log(`  Current: ${v.className}`);
      if (v.fix) {
        console.log(`  Fix:     ${v.fix}`);
      } else {
        console.log(`  Fix:     Manual fix required`);
      }
    }
  }

  console.log('\n');
  console.log('================================\n');

  if (shouldFix) {
    console.log('🔧 Applying fixes...\n');

    let fixedCount = 0;
    for (const [file, fileViolations] of Object.entries(byFile)) {
      const filePath = path.join(process.cwd(), file);
      if (applyFixes(filePath, fileViolations)) {
        fixedCount++;
        console.log(`✅ Fixed: ${file}`);
      }
    }

    console.log(`\n✅ Fixed ${fixedCount} file(s)\n`);

    const manualFixes = violations.filter(v => !v.fix).length;
    if (manualFixes > 0) {
      console.log(`⚠️  ${manualFixes} violation(s) require manual fixes\n`);
    }
  } else {
    console.log('💡 Run with --fix to automatically fix violations\n');
  }
}

/**
 * Main execution
 */
function main() {
  console.log('\n🎨 Checking contrast rules...\n');

  const files = [
    ...getTsxFiles(PAGES_DIR),
    ...getTsxFiles(COMPONENTS_DIR),
  ];

  console.log(`Found ${files.length} files to check\n`);

  for (const file of files) {
    checkFile(file);
  }

  printResults();

  // Exit with error if violations found
  if (violations.length > 0) {
    process.exit(1);
  }
}

main();
