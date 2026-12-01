English | [日本語](orchestor.ja.md)

# Orchestor

Orchestor is an AI creative platform. It generates images, video and audio as
asynchronous jobs in a workspace, through the `orc` CLI or the hosted MCP server.

## Choose a skill

### Core skills

| Task | Skill |
| --- | --- |
| Generate images or clips, edit an image with references, or animate first and last frames | [orchestor-generate](skills/orchestor-generate/SKILL.md) |
| Turn a product photo into packshots, lifestyle images, or other product stills while preserving product details | [orchestor-product-photoshoot](skills/orchestor-product-photoshoot/SKILL.md) |
| Trim, upscale, reframe, caption, or filter a video, remove a background, or make a portrait speak | [orchestor-video-edit](skills/orchestor-video-edit/SKILL.md) |
| Synthesize speech, choose a voice, change a voice, or transcribe audio | [orchestor-text-to-speech](skills/orchestor-text-to-speech/SKILL.md) |
| Import a reference video, transfer its motion to a new subject, or find a restyle preset | [orchestor-video-remix](skills/orchestor-video-remix/SKILL.md) |
| Assemble clips, narration, and music, edit audio ranges, or compose picture-in-picture | [orchestor-video-timeline](skills/orchestor-video-timeline/SKILL.md) |
| Install or update the skills, sign in, choose a workspace, or connect MCP | [orchestor-setup](skills/orchestor-setup/SKILL.md) |

### Job skills

| Task | Skill |
| --- | --- |
| Make a UGC-style ad from a product brief and source assets | [orchestor-ugc-ad-video](skills/orchestor-ugc-ad-video/SKILL.md) |
| Create distinct ad variants for testing | [orchestor-ad-creative-variations](skills/orchestor-ad-creative-variations/SKILL.md) |
| Make alternative video openings for an ad | [orchestor-video-ad-hooks](skills/orchestor-video-ad-hooks/SKILL.md) |
| Turn product references into a finished video ad | [orchestor-product-video-ad](skills/orchestor-product-video-ad/SKILL.md) |
| Create the images needed for an ecommerce listing | [orchestor-ecommerce-image-set](skills/orchestor-ecommerce-image-set/SKILL.md) |
| Create a thumbnail for a YouTube video | [orchestor-youtube-thumbnail](skills/orchestor-youtube-thumbnail/SKILL.md) |
| Make a narrated explainer using visuals and voiceover | [orchestor-faceless-explainer](skills/orchestor-faceless-explainer/SKILL.md) |
| Make a portrait deliver a script as a talking video | [orchestor-talking-avatar](skills/orchestor-talking-avatar/SKILL.md) |
| Dub a video with lip sync and captions in the target language | [orchestor-video-dubbing](skills/orchestor-video-dubbing/SKILL.md) |
| Prepare a vertical video for social media | [orchestor-social-vertical-video](skills/orchestor-social-vertical-video/SKILL.md) |
| Generate a music cue and optionally mix it under a video | [orchestor-background-music](skills/orchestor-background-music/SKILL.md) |
| Add checked captions to a video, burned in or as subtitle text | [orchestor-captions](skills/orchestor-captions/SKILL.md) |
| Turn a script into a timed narration track | [orchestor-voiceover](skills/orchestor-voiceover/SKILL.md) |
| Turn a storyboard into a consistent, assembled video | [orchestor-storyboard-to-video](skills/orchestor-storyboard-to-video/SKILL.md) |
| Make a looping hero video and poster for a landing page | [orchestor-landing-hero-video](skills/orchestor-landing-hero-video/SKILL.md) |
| Expand a logo and palette into on-brand social and marketing assets | [orchestor-brand-asset-pack](skills/orchestor-brand-asset-pack/SKILL.md) |
| Remove backgrounds from images or upscale them | [orchestor-image-upscale-cutout](skills/orchestor-image-upscale-cutout/SKILL.md) |
| Compare several models on the same prompt before choosing one | [orchestor-model-comparison](skills/orchestor-model-comparison/SKILL.md) |
| Rewrite a prompt that is giving weak results | [orchestor-prompt-improve](skills/orchestor-prompt-improve/SKILL.md) |
| Generate many images or videos from a list and collect them into a delivery folder | [orchestor-batch-generate](skills/orchestor-batch-generate/SKILL.md) |
| Score an existing ad and get ranked fixes | [orchestor-ad-creative-review](skills/orchestor-ad-creative-review/SKILL.md) |
| Break down an ad's structure and write an original brief for your product | [orchestor-ad-reverse-engineer](skills/orchestor-ad-reverse-engineer/SKILL.md) |
| Recreate a trending video's motion with your own character or mascot | [orchestor-trend-remix](skills/orchestor-trend-remix/SKILL.md) |

## Interfaces

The CLI (`orc`) and the hosted MCP server (`https://mcp.orchestor.io/mcp`) are
separate connections. Authenticate each one you use. Installing this plugin does
not grant workspace access.

## Jobs and credits

Every generation is a job that ends as `COMPLETED`, `FAILED` or `CANCELED`.
Generation spends the workspace's credits: submit only what the user asked for,
and reuse an idempotency key when resending the same request.
