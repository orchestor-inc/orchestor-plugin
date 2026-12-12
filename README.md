English | [日本語](README.ja.md)

# Orchestor Plugin

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Generate and edit images, video and audio with [Orchestor](https://www.orchestor.io),
the AI creative platform, without leaving your coding agent. One install adds the
Orchestor skills and the hosted MCP connection.

## Installation

```bash
npx plugins add orchestor-inc/orchestor-plugin
```

Choose your agent when prompted. To target Claude Code explicitly:

```bash
npx plugins add orchestor-inc/orchestor-plugin --target claude-code
```

Or use Claude Code's native marketplace commands:

```bash
claude plugin marketplace add orchestor-inc/orchestor-plugin
claude plugin install orchestor@orchestor
```

Restart your agent, open `/mcp` and sign in to Orchestor to authorize a workspace.
Installation does not grant access on its own.

### Supported tools

| Tool | Status |
| --- | --- |
| Claude Code | Manifest validation and plugin installation verified |
| OpenAI Codex | Plugin installer registration verified; authenticated runtime not tested |
| Cursor | Manifest included; runtime not tested |
| GitHub Copilot CLI | Generic plugin manifest included; runtime not tested |
| Grok Build | Generic plugin manifest included; runtime not tested |
| Kimi Code | Manifest included; runtime not tested |
| Gemini CLI | `gemini extensions install https://github.com/orchestor-inc/orchestor-plugin`; `gemini extensions validate` passes |
| Antigravity | `agy plugin install https://github.com/orchestor-inc/orchestor-plugin`; `agy plugin validate` passes |
| Perplexity | Upload this repository as a custom plugin (root `mcp.json` and `.claude-plugin/plugin.json`) |

Requires Node.js 24+ for installation and the session hook.

### Cline

1. In Cline, open **MCP Servers** → **Configure** → **Configure MCP Servers** to
   open `cline_mcp_settings.json`.
2. Add the `orchestor` entry under `mcpServers` and save the file.

   ```json
   {
     "mcpServers": {
       "orchestor": {
         "type": "streamableHttp",
         "url": "https://mcp.orchestor.io/mcp",
         "disabled": false,
         "autoApprove": []
       }
     }
   }
   ```

3. In **MCP Servers**, select **Authenticate** for `orchestor`. Sign in to
   Orchestor in your browser and authorize a workspace.

## Usage

Describe what you want:

> Generate a product shot of a white sneaker on a concrete floor with gpt-image-2.

> Make a 5-second video of waves at dawn with seedance-2.5 and give me the URL.

> Read this script aloud with a calm Japanese voice.

The agent picks the skill and a model from the catalog, submits the job, waits for it and
returns the output. Each generation spends credits from the authorized workspace.

## What's inside

| Component | Description |
| --- | --- |
| **MCP** | `.mcp.json` (and `mcp.json`, `mcp_config.json`, `gemini-extension.json` for other agents) connects to `https://mcp.orchestor.io/mcp` over OAuth. The plugin contains no credentials. |
| **[Core skills](orchestor.md#core-skills)** | 7 skills for setup, image and video generation, product photography, video editing, text to speech, motion transfer and timeline assembly. |
| **[Job skills](orchestor.md#job-skills)** | 35 skills for deliverables such as ads, UGC videos, thumbnails, dubbed videos and narrated explainers. |
| **Session hook** | Adds a short pointer to the plugin's skills at session start. It reads only packaged files: no project scan, network call or credential access. |

The skills also work with the `orc` CLI. Install it with
`curl -fsSL https://orchestor.io/install | sh`; CLI and MCP sign-ins are separate.

### New job skills in 0.7.0

| Skill | Task |
| --- | --- |
| [Ad resize pack](skills/orchestor-ad-resize-pack/SKILL.md) | Resize an approved ad for multiple placements |
| [Ad localization](skills/orchestor-ad-localization/SKILL.md) | Adapt ad copy, narration and captions for each market |
| [Game UA ad](skills/orchestor-game-ua-ad/SKILL.md) | Make a game install ad using actual gameplay |
| [Virtual try-on](skills/orchestor-virtual-try-on/SKILL.md) | Show a model wearing a photographed garment or accessory |
| [Social carousel](skills/orchestor-social-carousel/SKILL.md) | Create a set of slides and copy for a social post |
| [Article cover image](skills/orchestor-article-cover-image/SKILL.md) | Make an article cover, a social preview and a square image |
| [Music video](skills/orchestor-music-video/SKILL.md) | Cut a music video to the beats and sections of a song |
| [Picture story](skills/orchestor-picture-story/SKILL.md) | Illustrate a story with consistent characters across pages |
| [Podcast clip recut](skills/orchestor-podcast-clip-recut/SKILL.md) | Turn podcast or interview highlights into captioned vertical clips |
| [Character identity kit](skills/orchestor-character-identity-kit/SKILL.md) | Create reusable character sheets, reference images and an identity checklist |
| [Product launch video](skills/orchestor-product-launch-video/SKILL.md) | Make a launch film and shorter vertical cuts |
| [Campaign mockup set](skills/orchestor-campaign-mockup-set/SKILL.md) | Show an approved campaign visual across placements such as billboards and phone screens |

## Telemetry

This plugin does not send telemetry. Calls to Orchestor through the CLI or MCP
are product requests and follow the service's normal authentication.

[Privacy](https://www.orchestor.io/privacy)

## Skills source

The skills come from [orchestor-inc/skills](https://github.com/orchestor-inc/skills)
at the commit pinned in `skills-source.json`, verified by SHA-256. Do not edit
`skills/` here. To adopt a newer version, update the pin and run:

```bash
pnpm sync:skills
pnpm validate
pnpm test
```

To install the skills without the plugin, use the
[skills repository](https://github.com/orchestor-inc/skills). Pick one route so
the same skill is not installed twice.

## Development

```bash
pnpm validate
pnpm test
claude plugin validate .claude-plugin/plugin.json
claude plugin validate .claude-plugin/marketplace.json
```

No build step.

## Documentation

- [MCP setup](https://www.orchestor.io/docs/en/mcp)
- [CLI reference](https://www.orchestor.io/docs/en/cli)
- [Models](https://www.orchestor.io/docs/en/models)

## License

[MIT](LICENSE).
