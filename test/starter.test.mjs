import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const builtCss = fs.readFileSync(path.join(root, 'assets/css/starter.css'), 'utf8');

test('index.html exposes accessible landmarks, ordered headings, favicon, and modal wiring', () => {
  assert.match(html, /<html\s+lang="en">/i);
  assert.match(html, /<link\s+rel="icon"\s+href="data:image\/svg\+xml,/i);

  const mainMatches = html.match(/<main\b/gi) ?? [];
  assert.equal(mainMatches.length, 1, 'expected exactly one <main> landmark');

  const headings = [...html.matchAll(/<h([1-6])\b/gi)].map((match) => Number(match[1]));
  assert.ok(headings.length >= 2, 'expected page and modal headings');
  assert.equal(
    headings.filter((level) => level === 1).length,
    1,
    'expected exactly one <h1> heading',
  );
  assert.equal(headings[0], 1, 'first heading must be <h1>');
  for (let i = 1; i < headings.length; i += 1) {
    assert.ok(
      headings[i] <= headings[i - 1] + 1,
      `heading level skipped from h${headings[i - 1]} to h${headings[i]}`,
    );
  }

  assert.match(html, /data-bs-toggle="modal"/);
  assert.match(html, /data-bs-target="#exampleModal"/);
  assert.match(html, /id="exampleModal"/);
  assert.match(html, /aria-labelledby="exampleModalLabel"/);
  assert.match(html, /id="exampleModalLabel"/);
});

test('compiled starter.css includes custom Sass overrides and Bootstrap modal rules', () => {
  assert.ok(builtCss.length > 0, 'expected non-empty compiled starter.css');
  for (const token of [
    'purple',
    '#f5f5f5',
    'padding:3rem',
    '.btn-primary',
    '.btn-close',
    '.modal',
    '.modal-backdrop',
    '.modal-static',
    '.modal.show',
    '.fs-5',
  ]) {
    assert.ok(builtCss.includes(token), `expected compiled starter.css to include ${token}`);
  }
});

test('css-purge preserves dynamic Bootstrap modal classes required at runtime', () => {
  const purgeScript = pkg.scripts['css-purge'];
  assert.equal(typeof purgeScript, 'string');
  const safelistMatch = purgeScript.match(/--safelist\s+(.+)$/);
  assert.ok(safelistMatch, 'expected css-purge script to declare --safelist');
  const safelistTokens = safelistMatch[1].trim().split(/\s+/);

  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'bootstrap-sandbox-purge-'));
  try {
    const purgeBin = path.join(root, 'node_modules', '.bin', 'purgecss');
    execFileSync(
      purgeBin,
      [
        '--css',
        path.join(root, 'assets/css/starter.css'),
        '--content',
        path.join(root, 'index.html'),
        '--output',
        tempDir,
        '--safelist',
        ...safelistTokens,
      ],
      { cwd: root, stdio: 'pipe' },
    );

    const purgedCss = fs.readFileSync(path.join(tempDir, 'starter.css'), 'utf8');
    assert.ok(
      purgedCss.length < builtCss.length,
      'expected PurgeCSS output to be smaller than unpurged CSS',
    );
    for (const token of [
      'purple',
      '#f5f5f5',
      'padding:3rem',
      '.btn-primary',
      '.btn-close',
      '.modal',
      '.modal-backdrop',
      '.modal-static',
      '.modal.show',
      '.fade',
      '.show',
      '.fs-5',
    ]) {
      assert.ok(purgedCss.includes(token), `expected purged starter.css to retain ${token}`);
    }
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});
