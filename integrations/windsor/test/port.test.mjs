import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = fileURLToPath(new URL('..', import.meta.url));
const json = (file) => JSON.parse(readFileSync(file, 'utf8'));
const market = json(join(root, '.agents/plugins/marketplace.json'));
const spec = market.plugins.find((entry) => entry.name === 'marketing-agent-windsor');
const plugin = join(root, spec.source.path);
const manifest = json(join(plugin, '.codex-plugin/plugin.json'));
const skillRoot = join(plugin, manifest.skills);
const paths = readdirSync(skillRoot, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => join(skillRoot, entry.name, 'SKILL.md'));
const read = (file) => readFileSync(file, 'utf8');

test('installs one skill-only plugin without a second MCP or remote side effects', () => {
  assert.equal(market.name, 'marketing-agent-local');
  assert.equal(manifest.name, spec.name);
  assert.equal(spec.source.source, 'local');
  for (const key of ['mcpServers', 'hooks', 'apps']) assert.equal(manifest[key], undefined);
  for (const file of ['.mcp.json', 'hooks/hooks.json', '.app.json']) assert.equal(existsSync(join(plugin, file)), false);
  assert.match(read(join(plugin, 'LICENSE')), /MIT License/);
});

test('router exposes platform and cross-channel playbooks with valid references', () => {
  const router = read(join(skillRoot, 'marketing-agent-windsor', 'SKILL.md'));
  const required = ['diagnose-performance', 'analyse-creative', 'meta-creative-fatigue-detection',
    'clean-wasted-spend', 'shift-budget', 'build-reports', 'google-search-term-audit',
    'google-pmax-pulse', 'tiktok-ads', 'ga4-source-of-truth', 'yahoo-japan-ads'];
  for (const slug of required) assert.ok(router.includes(`../ma-${slug}/SKILL.md`), slug);
  for (const path of paths) {
    const body = read(path);
    assert.ok(body.startsWith(`---\nname: ${basename(dirname(path))}\ndescription: `), path);
    for (const [, target] of body.matchAll(/\]\((\.\.[^)]*)\)/g)) {
      assert.ok(existsSync(join(dirname(path), target)), `${path}: ${target}`);
    }
    if (!path.includes(join('skills', 'marketing-agent-windsor'))) {
      assert.match(body, /Windsor\.ai 取数约定/);
      assert.match(body, /全程只读/);
      const original = body.match(/上游 Marketing Agent 的 `([^`]+)`/)[1];
      assert.ok(existsSync(join(root, '../../plugins/gomarble/skills', original, 'SKILL.md')));
    }
  }
});

test('every runtime playbook avoids upstream tool calls and shares discovery-first reading', () => {
  const contract = read(join(plugin, 'references/windsor-read.md'));
  for (const call of ['get_connectors', 'get_fields', 'get_options', 'get_data']) {
    assert.ok(contract.includes(`\`${call}\``), call);
  }
  for (const path of [...paths, join(plugin, 'references/windsor-read.md')]) {
    assert.doesNotMatch(read(path), /apps\.gomarble\.ai|mcp__gomarble|recall_memory|load_skill|google_ads_run_gaql|facebook_get_adaccount_insights|execute_action/);
  }
});
