import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const routes = ['/', '/en/', '/projects/ahorrapp/', '/en/projects/ahorrapp/', '/projects/vscode-email/', '/en/projects/vscode-email/'];

for (const route of routes) {
  test(`built page has working local links and assets: ${route}`, { skip: !existsSync(dist) && 'Run pnpm run build to check generated pages' }, () => {
    const html = readFileSync(path.join(dist, route, 'index.html'), 'utf8');
    if (route === '/' || route === '/en/') {
      const extensionLink = html.indexOf('projects/vscode-email/');
      const ahorrappLink = html.indexOf('projects/ahorrapp/');
      assert.ok(extensionLink >= 0 && ahorrappLink > extensionLink, 'VS Code extension must precede Ahorrapp');
    }
    assert.match(html, new RegExp(`<html lang="${route.startsWith('/en/') ? 'en' : 'es'}"`));
    assert.match(html, /name="robots" content="noindex, nofollow, noarchive"/);
    assert.match(html, /id="view-toggle"/);
    assert.doesNotMatch(html, /href="[^"]*(?:documents\/profile|\/cv\/)/);
    assert.doesNotMatch(html, /screen\.png|case-screen|project-image-link/);
    for (const tag of html.matchAll(/<(?:a|img|script|link)\b[^>]*>/g)) {
      const attribute = tag[0].match(/(?:href|src)="([^"]+)"/);
      if (!attribute) continue;
      const target = new URL(attribute[1].replaceAll('&amp;', '&'), `https://portfolio.example${route}`);
      if (target.origin !== 'https://portfolio.example') continue;
      const filename = path.join(dist, target.pathname, target.pathname.endsWith('/') ? 'index.html' : '');
      assert.ok(existsSync(filename), `${route}: missing ${target.pathname}`);
      if (target.hash) {
        const destination = readFileSync(filename, 'utf8');
        assert.ok(destination.includes(`id="${target.hash.slice(1)}"`), `${route}: missing anchor ${target.hash}`);
      }
    }
  });
}
