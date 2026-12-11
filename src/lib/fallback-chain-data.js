import { OPENAI_MODELS } from './openai-models.js';
import { getOpenAIImageFallbackChain } from './openai-image-fallback.js';
import { GEMINI_IMAGE_MODELS } from './gemini-image-models.js';

// 実行と表示が同じ現行GAモデル順を使う。
export const GEMINI_TEXT_MODELS = [
  { id: 'gemini-3.8-flash', label: 'Tier1: Gemini 3.8 Flash' },
  { id: 'gemini-3.6-flash', label: 'Tier2: Gemini 3.6 Flash' },
  { id: 'gemini-3.5-flash-lite', label: 'Tier3: Gemini 3.5 Flash-Lite' },
  { id: 'gemini-3.1-flash-lite', label: 'Tier4: Gemini 3.1 Flash-Lite' },
];

export const FALLBACK_CHAINS = [
  {
    id: 'suggest-scene-gemini',
    step: 'AI Suggestion',
    label: 'Scene Suggestion / シーン提案',
    description: 'ランダムなシーン説明を提案する。Gemini 3.8 Flashから、表示された現行GAモデルの順に試行します。',
    provider: 'Gemini',
    sourceFile: 'src/panorama.js',
    models: GEMINI_TEXT_MODELS
  },
  {
    id: 'suggest-scene-openai',
    step: 'AI Suggestion',
    label: 'Scene Suggestion / シーン提案',
    description: 'ランダムなシーン説明を提案する。※注記: 現在のアプリのAPIは、最新APIの対応状況や安定稼働を考慮し、あえて古い世代のモデルをPrimaryに設定している場合があります。',
    provider: 'OpenAI',
    sourceFile: 'src/panorama.js',
    models: OPENAI_MODELS.map((model, index) => ({ id: model.id, label: `OpenAI ${index === 0 ? 'Primary' : 'Backup'}: ${model.label}` }))
  },
  {
    id: 'suggest-style-gemini',
    step: 'AI Suggestion',
    label: 'Style Suggestion / スタイル提案',
    description: 'シーン説明に合う画像スタイルをAIが提案する。Gemini 3.8 Flashから、表示された現行GAモデルの順に試行します。',
    provider: 'Gemini',
    sourceFile: 'src/panorama.js',
    models: GEMINI_TEXT_MODELS
  },
  {
    id: 'suggest-style-openai',
    step: 'AI Suggestion',
    label: 'Style Suggestion / スタイル提案',
    description: 'シーン説明に合う画像スタイルをAIが提案する。※注記: 現在のアプリのAPIは、最新APIの対応状況や安定稼働を考慮し、あえて古い世代のモデルをPrimaryに設定している場合があります。',
    provider: 'OpenAI',
    sourceFile: 'src/panorama.js',
    models: OPENAI_MODELS.map((model, index) => ({ id: model.id, label: `OpenAI ${index === 0 ? 'Primary' : 'Backup'}: ${model.label}` }))
  },
  {
    id: 'direct-gemini',
    step: 'Direct 360°',
    label: 'Text to panorama / 文章から360°を直接生成',
    description: '元画像の作成と解析を省き、21:9の全景を生成。2:1に調整後、全景と背面を検査し、不合格時は1回再生成します。',
    provider: 'Gemini',
    sourceFile: 'src/panorama.js',
    models: GEMINI_IMAGE_MODELS
  },
  {
    id: 'direct-qa-gemini',
    step: 'Direct 360°',
    label: 'Panorama inspection / 全景と背面の検査',
    description: '全景と、左右端のつなぎ目を中心にした背面の画像を確認します。',
    provider: 'Gemini',
    sourceFile: 'src/panorama.js',
    models: GEMINI_TEXT_MODELS
  },
  {
    id: 'step1-gemini',
    step: 'STEP 1',
    label: 'Image Generation / 画像生成',
    description: 'テキストプロンプトから背景イラスト画像を生成する。※注記: 現在のアプリのAPIは、最新APIの対応状況や安定稼働を考慮し、あえて古い世代のモデルをPrimaryに設定している場合があります。',
    provider: 'Gemini',
    sourceFile: 'src/panorama.js',
    models: GEMINI_IMAGE_MODELS
  },
  {
    id: 'step1-openai',
    step: 'STEP 1',
    label: 'Image Generation / 画像生成',
    description: 'テキストプロンプトから背景イラスト画像を生成する。※注記: 現在のアプリのAPIは、最新APIの対応状況や安定稼働を考慮し、あえて古い世代のモデルをPrimaryに設定している場合があります。',
    provider: 'OpenAI',
    sourceFile: 'src/panorama.js',
    models: getOpenAIImageFallbackChain()
  },
  {
    id: 'step2-analyze-openai',
    step: 'STEP 2',
    label: 'Image Analysis / 画像解析',
    description: '入力画像を解析し、360度パノラマ生成のためのプロンプトを作成する。※注記: 現在のアプリのAPIは、最新APIの対応状況や安定稼働を考慮し、あえて古い世代のモデルをPrimaryに設定している場合があります。',
    provider: 'OpenAI',
    sourceFile: 'src/panorama.js',
    models: OPENAI_MODELS.map((model, index) => ({ id: model.id, label: `OpenAI ${index === 0 ? 'Primary' : 'Backup'}: ${model.label}` }))
  },
  {
    id: 'step2-gemini',
    step: 'STEP 2',
    label: 'Panorama Expansion / パノラマ拡張',
    description: '既存の画像を360度パノラマ画像に拡張する。※注記: 現在のアプリのAPIは、最新APIの対応状況や安定稼働を考慮し、あえて古い世代のモデルをPrimaryに設定している場合があります。',
    provider: 'Gemini',
    sourceFile: 'src/panorama.js',
    models: GEMINI_IMAGE_MODELS
  },
  {
    id: 'step2-openai',
    step: 'STEP 2',
    label: 'Panorama Expansion / パノラマ拡張',
    description: '元画像とマスクで2:1の360°画像を生成・補正し、継ぎ目を正面から見た視野も検査します。',
    provider: 'OpenAI',
    sourceFile: 'src/panorama.js',
    models: getOpenAIImageFallbackChain()
  }
];

export const FALLBACK_CHAIN_HISTORY = [
  {
    version: '1.4.9', date: '2026-11-05 JST',
    note: 'OpenAI画像生成・360°拡張・部分編集をGPT Image 2.6 Sunburst優先に更新。元画像の保持と継ぎ目の検査・補正を改善しました。',
    changes: [{ step: 'STEP 1 / STEP 2 (OpenAI)', detail: 'gpt-image-2.6-sunburst / xhigh -> eligible provider errors only: gpt-image-2 / high' }],
  },
  {
    version: '1.4.8', date: '2026-11-03 JST',
    note: 'Geminiの文章提案から終了予定モデルと移動する別名を除き、実行と表示で候補一覧を共有しました。',
    changes: [
      { step: 'AI Suggestion (Gemini)', detail: 'gemini-3.8-flash -> gemini-3.6-flash -> gemini-3.5-flash-lite -> gemini-3.1-flash-lite' },
    ],
  },
  {
    version: '1.4.5', date: '2026-10-07 JST',
    note: '画像生成・360度拡張・修正をNano Banana 2.1のInteractions APIへ更新。Model Chainも同じ定義に統一。',
    changes: [
      { step: 'STEP 1 / STEP 2 (Gemini)', detail: 'gemini-nano-banana-3。作画と継ぎ目の修復を同じモデルで実行。' },
    ],
  },
  {
    version: '1.4.3',
    date: '2026-10-01 JST',
    note: 'All 11 OpenAI text/vision models are selectable; Sol 6.1 is the default and each call starts at the selected model with downward-only fallback.',
    changes: [
      { step: 'Text / Vision', detail: 'selected model -> lower catalog models; actual trying/adopted status shown separately for text and vision' },
      { step: 'Response Gate', detail: 'reject truncated/refused responses; auth and quota failures stop the chain' }
    ]
  },
  {
    version: '1.4.0',
    date: '2026-07-22 JST',
    note: 'Provider isolation hardened: provider changes discard generated state and model-chain display labels every fallback as provider-local.',
    changes: [
      { step: 'Provider Change', detail: 'clear source, panorama, viewer, and retry state' },
      { step: 'Fallback Boundary', detail: 'Gemini only -> Gemini models; OpenAI only -> OpenAI models' }
    ]
  },
  {
    version: '1.3.9',
    date: '2026-07-22 JST',
    note: 'Spatial-ledger panorama routine added: bounded scene inventory, semantic QA, one fail-closed correction, and aligned OpenAI 600-second processing limit.',
    changes: [
      { step: 'Spatial Ledger', detail: 'major objects, openings, architecture, lighting, density' },
      { step: 'Semantic QA', detail: 'object, opening, architecture, lighting, density, and seam checks' },
      { step: 'Correction', detail: 'one ledger-guided regeneration; second rejection fails closed' },
      { step: 'OpenAI Timeout', detail: 'GPT Image 2.5 -> 2.0 shares one 600-second processing limit' }
    ]
  },
  {
    version: '1.3.8',
    date: '2026-06-19 21:29 JST',
    note: 'Nano Banana Pro v4.7.1の最新Fallback Chainを360度アプリ向けに反映。360度生成は互換性のためGemini画像フォールバックを維持。',
    changes: [
      { step: 'AI Suggestion (OpenAI)', detail: 'gpt-4.1 -> 4.1-mini -> 4.1-nano -> 4o' },
      { step: 'STEP 1 (Gemini)', detail: 'gemini-3.1-flash-image -> 2.5-flash-image (compatibility fallback)' },
      { step: 'STEP 2 Analyze (OpenAI)', detail: 'gpt-4.1 -> 4.1-mini -> 4.1-nano -> 4o (Vision)' },
      { step: 'STEP 2 Generate (Gemini)', detail: 'gemini-3.1-flash-image -> 2.5-flash-image (compatibility fallback)' },
      { step: 'STEP 1/2 (OpenAI Image)', detail: 'GPT Image 2.5 Sunburst/xhigh -> GPT Image 2.0/high / output_format=png / shared 600s timeout' },
      { step: 'Timeout', detail: 'Gemini image generation 120s / OpenAI vision 60s' }
    ]
  },
  {
    version: '1.3.5',
    date: '2026-05-30 14:02 JST',
    note: '初期スナップショット（フォールバックチェーン ビューア導入時点の構成）',
    changes: [
      { step: 'AI Suggestion (Gemini)', detail: 'gemini-3.5-flash -> 2.5-flash -> 2.5-pro -> flash-latest -> pro-latest' },
      { step: 'AI Suggestion (OpenAI)', detail: 'gpt-4o -> 4o-mini' },
      { step: 'STEP 1 (Gemini)', detail: 'gemini-3.1-flash-image-preview -> 2.5-flash-image' },
      { step: 'STEP 1 (OpenAI)', detail: 'GPT Image 2.5 Sunburst/xhigh -> GPT Image 2.0/high' },
      { step: 'STEP 2 (Gemini)', detail: 'gemini-3.1-flash-image-preview -> 2.5-flash-image' },
      { step: 'STEP 2 (OpenAI)', detail: 'gpt-4o -> 4o-mini (Vision) / GPT Image 2.5 Sunburst/xhigh -> GPT Image 2.0/high' }
    ]
  }
];
