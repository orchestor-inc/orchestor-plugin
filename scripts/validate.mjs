import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve, dirname, join, relative, sep } from 'node:path';
const root = fileURLToPath(new URL('../', import.meta.url));
const json = path => JSON.parse(readFileSync(resolve(root, path), 'utf8'));
const pkg = json('package.json');
for (const dir of ['.claude-plugin', '.cursor-plugin', '.plugin', '.kimi-plugin']) {
  const manifest = json(`${dir}/plugin.json`);
  assert.equal(manifest.name, 'orchestor');
  assert.equal(manifest.version, pkg.version);
  assert.equal(manifest.repository, 'https://github.com/orchestor-inc/orchestor-plugin');
}
const antigravity = json('.antigravity-plugin/plugin.json');
assert.equal(antigravity.name, 'orchestor');
assert.equal(antigravity.version, pkg.version);
assert.ok(existsSync(resolve(root, antigravity.logo)));
const gemini = json('gemini-extension.json');
assert.equal(gemini.name, 'orchestor');
assert.equal(gemini.version, pkg.version);
assert.ok(existsSync(resolve(root, gemini.contextFileName)));
assert.equal(gemini.mcpServers.orchestor.httpUrl, 'https://mcp.orchestor.io/mcp');
assert.deepEqual(json('mcp_config.json'), {mcpServers:{orchestor:{url:'https://mcp.orchestor.io/mcp'}}});
const manifest = json('.claude-plugin/plugin.json');
for (const path of [...(manifest.commands ?? []), ...(manifest.agents ?? [])]) {
  assert.ok(existsSync(resolve(root, path)), `Missing component: ${path}`);
}
const market = json('.claude-plugin/marketplace.json');
assert.equal(market.plugins[0].name, manifest.name);
assert.equal(market.plugins[0].version, pkg.version);
assert.equal(market.plugins[0].source, './');
const source = json('skills-source.json');
assert.match(source.commit, /^[a-f0-9]{40}$/);
assert.equal(source.repository, 'https://github.com/orchestor-inc/skills.git');
assert.equal(Object.keys(source.skills).length, 42, 'Expected 42 pinned skills');
assert.deepEqual(readdirSync(resolve(root, 'skills')).sort(), Object.keys(source.skills).sort());
for (const [name, files] of Object.entries(source.skills)) {
  assert.match(name, /^orchestor(?:-[a-z0-9]+)*$/);
  assert.ok(files['SKILL.md']);
  const skillDir = resolve(root, 'skills', name);
  const bundledFiles = readdirSync(skillDir, { recursive: true, withFileTypes: true })
    .filter(entry => !entry.isDirectory())
    .map(entry => relative(skillDir, join(entry.parentPath, entry.name)).split(sep).join('/'));
  assert.deepEqual(bundledFiles.sort(), Object.keys(files).sort(), `File list mismatch: ${name}`);
  for (const [relativePath, digest] of Object.entries(files)) {
    const path = resolve(skillDir, relativePath);
    assert.ok(path.startsWith(skillDir + sep));
    const body = readFileSync(path);
    assert.equal(createHash('sha256').update(body).digest('hex'), digest, `Skill drift: ${name}/${relativePath}`);
    for (const [, link] of body.toString('utf8').matchAll(/\]\(([^)]+)\)/g)) {
      if (/^https?:/.test(link)) continue;
      const target = resolve(dirname(path), link.split('#')[0]);
      assert.ok(target.startsWith(root), `Escaping link: ${link}`);
      assert.ok(existsSync(target), `Missing link: ${link}`);
    }
  }
}
for (const path of ['.mcp.json', 'mcp.json']) {
  assert.deepEqual(json(path), {mcpServers:{orchestor:{type:'http',url:'https://mcp.orchestor.io/mcp'}}});
}
assert.equal(json('.kimi-plugin/plugin.json').mcpServers.orchestor.url, 'https://mcp.orchestor.io/mcp');
console.log(`Validated ${Object.keys(source.skills).length} pinned skills, 6 plugin manifests, the marketplace entry, commands, agents, and MCP settings`);
