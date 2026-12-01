[English](orchestor.md) | 日本語

# Orchestor

Orchestor は AI クリエイティブプラットフォームです。`orc` CLI またはホスト型 MCP サーバーを通じて、画像・動画・音声をワークスペース内の非同期ジョブとして生成します。

## スキルを選ぶ

### コアスキル

| タスク | スキル |
| --- | --- |
| 画像や動画を生成する、参考画像を使って編集する、最初と最後の画像を指定して動画にする | [orchestor-generate](skills/orchestor-generate/SKILL.ja.md) |
| 商品写真をもとに、商品の細部を変えずに白背景や使用シーンの画像を作る | [orchestor-product-photoshoot](skills/orchestor-product-photoshoot/SKILL.ja.md) |
| 動画のトリミング、高解像度化、縦横比の変更、字幕やフィルターの追加、背景除去、人物写真の動画化を行う | [orchestor-video-edit](skills/orchestor-video-edit/SKILL.ja.md) |
| 原稿を読み上げる、声を選ぶ、録音の声を変換する、音声を文字起こしする | [orchestor-text-to-speech](skills/orchestor-text-to-speech/SKILL.ja.md) |
| 参考動画を取り込む、別の被写体に動きを移す、スタイル変換用のプリセットを探す | [orchestor-video-remix](skills/orchestor-video-remix/SKILL.ja.md) |
| クリップ、ナレーション、音楽をまとめる、音声の区間を編集する、動画を小窓で重ねる | [orchestor-video-timeline](skills/orchestor-video-timeline/SKILL.ja.md) |
| スキルの導入・更新、サインイン、ワークスペースの選択、MCP の接続を行う | [orchestor-setup](skills/orchestor-setup/SKILL.ja.md) |

### ジョブスキル

| タスク | スキル |
| --- | --- |
| 商品情報と素材から UGC 風の広告動画を作る | [orchestor-ugc-ad-video](skills/orchestor-ugc-ad-video/SKILL.ja.md) |
| 広告テスト用に切り口の異なる素材を作る | [orchestor-ad-creative-variations](skills/orchestor-ad-creative-variations/SKILL.ja.md) |
| 広告動画の冒頭を複数パターン作る | [orchestor-video-ad-hooks](skills/orchestor-video-ad-hooks/SKILL.ja.md) |
| 商品写真などの参考素材から広告動画を作る | [orchestor-product-video-ad](skills/orchestor-product-video-ad/SKILL.ja.md) |
| 商品ページに必要な画像一式を作る | [orchestor-ecommerce-image-set](skills/orchestor-ecommerce-image-set/SKILL.ja.md) |
| YouTube 動画のサムネイルを作る | [orchestor-youtube-thumbnail](skills/orchestor-youtube-thumbnail/SKILL.ja.md) |
| 映像とナレーションで、話者の顔を出さない解説動画を作る | [orchestor-faceless-explainer](skills/orchestor-faceless-explainer/SKILL.ja.md) |
| 人物画像と原稿から、人物が話す動画を作る | [orchestor-talking-avatar](skills/orchestor-talking-avatar/SKILL.ja.md) |
| 口の動きを合わせて動画を吹き替え、翻訳先の言語で字幕を付ける | [orchestor-video-dubbing](skills/orchestor-video-dubbing/SKILL.ja.md) |
| SNS 向けに縦型の動画を仕上げる | [orchestor-social-vertical-video](skills/orchestor-social-vertical-video/SKILL.ja.md) |
| BGM を作り、必要に応じて動画に重ねる | [orchestor-background-music](skills/orchestor-background-music/SKILL.ja.md) |
| 動画に字幕を付ける（焼き付け、または字幕テキスト） | [orchestor-captions](skills/orchestor-captions/SKILL.ja.md) |
| 台本から尺に合ったナレーションを作る | [orchestor-voiceover](skills/orchestor-voiceover/SKILL.ja.md) |
| 絵コンテから一貫した動画を作り、つなげる | [orchestor-storyboard-to-video](skills/orchestor-storyboard-to-video/SKILL.ja.md) |
| LP 用のループするヒーロー動画とポスター画像を作る | [orchestor-landing-hero-video](skills/orchestor-landing-hero-video/SKILL.ja.md) |
| ロゴと配色から SNS やマーケティング用の素材をそろえる | [orchestor-brand-asset-pack](skills/orchestor-brand-asset-pack/SKILL.ja.md) |
| 画像の背景を除去する、または高解像度化する | [orchestor-image-upscale-cutout](skills/orchestor-image-upscale-cutout/SKILL.ja.md) |
| 同じプロンプトで複数のモデルを比べてから選ぶ | [orchestor-model-comparison](skills/orchestor-model-comparison/SKILL.ja.md) |
| うまくいかないプロンプトを書き直す | [orchestor-prompt-improve](skills/orchestor-prompt-improve/SKILL.ja.md) |
| 一覧から画像や動画をまとめて生成し、納品用のフォルダにまとめる | [orchestor-batch-generate](skills/orchestor-batch-generate/SKILL.ja.md) |
| 既存の広告を採点し、直す点を優先度順に出す | [orchestor-ad-creative-review](skills/orchestor-ad-creative-review/SKILL.ja.md) |
| 広告の構成を分解し、自社商品用のオリジナルの企画を書く | [orchestor-ad-reverse-engineer](skills/orchestor-ad-reverse-engineer/SKILL.ja.md) |
| 流行の動画の動きを、自社のキャラクターで再現する | [orchestor-trend-remix](skills/orchestor-trend-remix/SKILL.ja.md) |

## インターフェース

CLI（`orc`）とホスト型 MCP サーバー（`https://mcp.orchestor.io/mcp`）は別々の接続です。使うものそれぞれで認証してください。このプラグインをインストールしても、ワークスペースへのアクセス権は付与されません。

## ジョブとクレジット

生成はすべてジョブで、`COMPLETED`、`FAILED`、`CANCELED` のいずれかで終わります。生成にはワークスペースのクレジットを消費します。ユーザーが頼んだものだけを送信し、同じリクエストを再送するときは idempotency key を再利用してください。

<!-- translation-source-sha256: db7952bb4642b48e968d19e5085ea951efd3d68feb45c230920e55684e1cec90 -->
