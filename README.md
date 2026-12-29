# 360° AI Panorama Generator / 360度AIパノラマ生成ツール

[Release notes / 更新内容](docs/releases/v1.6.1.md)

[Technical paper (English)](https://docs.google.com/document/d/1aFk4XwISx1ivyLjUes6-SM-_tk9UXMTfp-TN5EJN8QI/edit) · [技術論文（日本語）](https://docs.google.com/document/d/1ZJvao5kWwcHqGB7ARr22HWB7JxJsE8kej84WDVbpmZM/edit)

OpenAI scene and style suggestions, image analysis, and spatial checks now offers **GPT-6.2 Sol** and **GPT-6.2 Astra**. The initial selection is **GPT-6 Luna**. / OpenAIによるシーン・画風提案、画像解析、空間構成の確認に **GPT-6.2 Sol** と **GPT-6.2 Astra** を追加しました。初期選択は **GPT-6 Luna** です。

Standard input / output per million tokens: GPT-6 Luna $0.10 / $0.50, GPT-6.2 Sol $2 / $10, GPT-6.2 Astra $8 / $40 (November 18, 2026). / 100万トークン当たりの通常入力／出力単価はGPT-6 Luna $0.10／$0.50、GPT-6.2 Sol $2／$10、GPT-6.2 Astra $8／$40です（2026年11月18日確認）。

### Stop AI communication / AI通信の強制切断

The red **Stop AI communication** button is enabled while AI work is running, including waiting for reasoning and receiving a response. It cancels the active requests and prevents subsequent fallback, automatic corrections and late result adoption. It is disabled when idle or already stopped. Your inputs, keys and previously accepted results remain available; start again with the normal generation button. Provider billing already incurred is separate. / 赤い「AI通信を強制切断」は、思考待ち・応答受信中を含むAI処理中だけ押せます。実行中の通信を中断し、後続のモデル切替・自動修正と遅延結果の採用を止めます。待機中・中断済みは非活性です。入力・キー・採用済みの結果は保持し、通常の生成ボタンで再実行できます。既に発生したAPI利用料金は別です。



**Gemini model route / Geminiモデル候補**: `gemini-helium` → `gemini-3.6-flash` → `gemini-3.5-flash-lite` → `gemini-3.1-flash-lite`. Explicit stable IDs avoid the December 1, 2026 redirects; image-generation models keep their dedicated routes. / 2026年12月1日の旧モデル自動転送に依存しないよう、現行GAモデルを明示します。画像生成は専用のモデル経路を使います。

> **MIT License; your outputs remain yours.** You may use, modify, redistribute and sell the app, including in paid products and services, without individual permission from FURU. Retain the copyright and MIT license notices in copies or substantial portions of the software. External API fees and third-party terms are separate. / **アプリはMITライセンス。成果物の権利は従来どおり利用者に帰属します。** アプリの利用・改変・再配布・販売、有料商品やサービスへの組み込みに、FURUへの個別許可は不要です。ソフトウェアの複製または重要な部分には著作権表示とMITの許諾表示を残してください。外部API料金と第三者の条件は別です。

[![360° AI Panorama Generator デモサイトを開く。リンク先: https://furuyan1234.github.io/panoforge/](docs/assets/demo-site-button.png)](https://furuyan1234.github.io/panoforge/)

[![Download the Windows local app ZIP / Windows用ローカルアプリZIPをダウンロード](docs/assets/local-download-banner.png)](https://github.com/FURUYAN1234/panoforge/archive/refs/heads/master.zip)

**Local app ZIP / ローカルアプリZIP:** Download and extract the entire ZIP, then double-click `start_panorama_generator.bat` on Windows. The launcher prepares Node.js, app dependencies and the MCP build on first launch. Keep it open until the app appears. Internet access and the selected provider's API key are required for AI API features; API charges are separate. / ZIP全体をダウンロードしてすべて展開し、Windowsで `start_panorama_generator.bat` をダブルクリックします。初回は同じバッチがNode.js・アプリの依存関係・MCP接続用のビルドを準備し、そのままアプリを開きます。AIのAPI機能にはインターネット接続と利用する事業者のAPIキーが必要で、API利用料金は別途かかります。


Demo URL / デモサイト: [https://furuyan1234.github.io/panoforge/](https://furuyan1234.github.io/panoforge/)

### PDF manuals / PDFマニュアル

Japanese A4 guides cover application operation and OpenAI / Gemini API setup. / 日本語A4版でアプリの操作とOpenAI・Gemini APIの取得・設定を説明します。

[![Open the application manual PDF / 操作マニュアルPDFを開く](docs/assets/panoforge-manual-button.png)](https://furuyan1234.github.io/panoforge/downloads/panoforge-manual.pdf)

[![Open the OpenAI / Gemini API setup guide PDF / OpenAI・Gemini API設定ガイドPDFを開く](docs/assets/panoforge-api-guide-button.png)](https://furuyan1234.github.io/panoforge/downloads/panoforge-api-guide.pdf)




**v1.6.1** — AI-driven 360° panoramic background generation and expansion tool using Gemini & OpenAI API / Gemini API と OpenAI API を使用したAI駆動の360度パノラマ背景生成・拡張ツール (Dual-API)

[!['ChatGPT Image 2026年6月25日 22_19_30'](https://github.com/user-attachments/assets/d850ac7f-aa1c-40cc-a378-b8c6673c726c)](https://youtu.be/pqYVxUUg0Cs?si=27g1I3tO2EuZkOuxJ)

> **[[Super FURU AI 4-koma System](https://github.com/FURUYAN1234/nano-banana-pro)](https://github.com/FURUYAN1234/nano-banana-pro) Integration / 連携対応**
> The generated 360° spatial images provide overwhelming immersion as manga backgrounds and video assets. / 生成された360度空間画像は、漫画の背景や動画素材として圧倒的な没入感を提供します。

---

## Introduction video / 紹介動画

[![Watch the 360° AI Panorama Generator introduction / 360° AI Panorama Generatorの紹介動画を見る](https://i.ytimg.com/vi/rrTTzcL8xm8/hqdefault.jpg)](https://youtu.be/rrTTzcL8xm8)

## 🚀 Overview / 概要

360° AI Panorama Generator is an experimental tool that generates "360-degree equirectangular panoramic images" from text or a single image, allowing interactive viewing and capturing via an integrated 3D viewer. / 360° AI Panorama Generatorは、テキストや1枚の画像から「360度エクイレクタングラー（正距円筒図法）パノラマ画像」を生成し、内蔵の3Dビューワーでインタラクティブに確認・キャプチャできる実験的ツールです。

It provides seamless 360-degree environments as background assets for manga and video production tools like Super FURU AI 4-koma System, supporting highly immersive expressions. / Super FURU AI 4-koma System などの漫画・動画制作ツールにおいて、背景素材としてシームレスな360度空間を提供し、没入感のある表現をサポートします。

## Current Release Line / 現行仕様

The current public line is **v1.6.1**. Both Gemini and OpenAI can generate panoramas. / 現行公開版は **v1.6.1** です。Gemini と OpenAI の両方でパノラマを生成できます。

### Direct 360° generation with Gemini / Geminiで文章から360°を直接生成

1. Connect Gemini, select **テキストから生成**, then enter a scene and a style. For example, try a red lighthouse in front, the sea to the left and pines to the right, in watercolor. / Geminiに接続し、**テキストから生成**でシーンと画風を指定します。例は「正面に赤い灯台、左に海、右に松林」と「水彩画」です。
2. Select **文章から360°を直接生成**. Nano Banana 3 receives text only and a 21:9 aspect request. The full image is resampled to 2:1 without cropping. / **文章から360°を直接生成**を押すと、Nano Banana 3が元画像の生成・解析を省いて全周を描きます。21:9を指定して生成し、上下左右を切らずに2:1へ調整します。
3. Gemini inspects the panorama and a perspective view of the rear join. A failed inspection triggers one additional generation and check, billed separately. If that fails, inspect the rejected image and rear view before retrying. / Geminiが全景と背面のつなぎ目を検査します。不合格時には有料の再生成と再検査を各1回行います。再度不合格の場合は「検査対象の画像を見る」で全景と背面を確認できます。
4. Open **ビューワー** to check the horizon, rear, sky and floor. Lines and textures may converge at the poles. Download the full GPano JPEG for a 360° viewer. / **ビューワー**で水平線、背面、真上、足元を確認します。天井や床の模様が上下の中心に寄ることがあります。360°用には全景のJPEGをダウンロードしてください。GPano情報が付きます。

To review composition first, select **元画像を生成して構図を確認**, then **360°パノラマに拡張**. Dropped images, OpenAI and the existing MCP base/expand actions retain their previous workflow. / 構図を先に確認する場合は**元画像を生成して構図を確認**を選び、プレビュー後に**360°パノラマに拡張**を押します。手持ちの画像を使う場合、OpenAI、MCPの元画像生成・拡張は従来どおりです。

### Spatial-Ledger Panorama Routine / 空間台帳パノラマ・ルーチン

The image expansion path is not a blind request to "extend in every direction." Before creating a panorama, the selected provider produces a bounded JSON spatial ledger for the source image: major objects, doors/windows and other openings, architectural structure, lighting, and scene density. The panorama prompt carries that ledger forward, so furniture placement, empty areas, structure, and light have an explicit continuity contract instead of relying only on a style description. / パノラマ拡張は、単に「360度に広げる」と依頼する処理ではありません。拡張前に選択中のプロバイダが、主要物体・ドアや窓などの開口部・建築構造・照明・情報量を限定JSONの空間台帳として抽出します。生成プロンプトにはこの台帳を引き継ぐため、家具の配置、余白、構造、光について明示的な連続性の契約を渡します。

1. **Base image / 元画像** — Create a text-to-image seed or accept a dropped image.
2. **Spatial ledger / 空間台帳** — Extract only the scene facts needed for continuity. Duplicate entries are removed and malformed model JSON fails closed.
3. **Panorama generation / パノラマ生成** — OpenAI projects the source onto a 2048×1024 sphere texture and sends those pixels and an edit mask to the image API. It restores the known central region before inspection. / OpenAIでは元画像を2048×1024の球面用画像へ投影し、画像と編集マスクをAPIへ渡します。見えている中央部分を保持したうえで検査します。
4. **Semantic QA / 意味的QA** — Check objects, openings, structure, lighting and continuity. OpenAI compares the original reference, the full panorama, the centered seam and a 90° perspective view facing the seam. Ordinary repeating features outside the partial reference are not treated as duplicates solely by count. Gemini checks the generated image before blending. / 物体、開口部、構造、光、つなぎ目を確認します。OpenAIでは元画像、全周画像、中央へ移したつなぎ目、つなぎ目を正面から見た90°の視野を比較します。元画像に写らない範囲の通常の反復構造は、個数だけで重複と判定しません。Geminiではブレンド前に検査します。
5. **One bounded correction / 最大1回の補正** — OpenAI edits a local seam defect or repeats outpainting from the same fixed reference for wider defects. Gemini retains its single regeneration. A second rejection stops processing and makes the inspected image available as an unverified diagnostic. / OpenAIでは、つなぎ目だけの不具合は部分編集し、広い範囲の不具合は同じ元画像を保持して周囲を再生成します。Geminiの再生成も最大1回です。再検査で不合格なら停止し、理由と検査対象の未合格画像を確認できます。
6. **Viewer / ビューワー** — An accepted image opens in the Three.js viewer. Rotate through the seam before exporting. / 検査を通った画像はThree.jsビューワーで開けます。書き出す前に回転させ、つなぎ目を確認してください。

This routine improves scene-level continuity, but it is not a 3D reconstruction or a mathematical guarantee that every object is identical around the entire sphere. The viewer remains the final human inspection surface; rotate it to inspect multiple directions before exporting. / このルーチンはシーン全体の整合性を高めますが、3D復元や、球全周で全物体が完全一致することの数学的保証ではありません。書き出し前にビューワーを回転し、複数方向を人間が確認することが最終確認になります。

For OpenAI, the selected vision model (default GPT-6 Luna) extracts the inventory directly from the source image. GPT Image 2.6 Sunburst/xhigh fills the unseen directions using the projected image and mask. With no lens calibration, projection assumes a level camera and a 90° horizontal field of view; the narrow source boundary is feathered. The unseen space is generated, not recovered from measured 3D geometry. Each OpenAI image request has a **600-second (10-minute)** limit. / OpenAIでは選択したVisionモデル（既定GPT-6 Luna）が元画像から直接台帳を抽出し、GPT Image 2.6 Sunburst/xhighが投影画像とマスクを使って見えていない方向を補います。レンズの校正情報がないため、水平なカメラと水平画角90°を仮定し、元画像の狭い境界だけをなじませます。見えない空間はAIによる生成であり、実測した3D形状の復元ではありません。OpenAI画像リクエストは1回につき **600秒（10分）** が上限です。

### Provider Isolation / プロバイダ分離

Gemini and OpenAI are independent execution paths. A Gemini request can retry only Gemini models, and an OpenAI request can retry only OpenAI models; neither provider is ever used as the other provider's fallback. Changing the configured provider clears the source image, generated panorama, viewer, and retry state. To continue after switching, create or upload a new source image under the newly selected provider. / GeminiとOpenAIは完全に独立した実行経路です。Geminiのリトライ先はGeminiモデルだけ、OpenAIのリトライ先はOpenAIモデルだけであり、相互にフォールバックすることはありません。設定プロバイダを切り替えた瞬間、元画像・生成済みパノラマ・ビューワー・再試行状態をすべて消去します。切替後に続ける場合は、新しく選択したプロバイダで元画像を生成またはアップロードしてください。

* **Gemini image path / Gemini画像生成**: Nano Banana 3 (`gemini-nano-banana-3`) uses the Interactions API for image creation, panorama expansion and spatial repairs. The Model Chain display uses the same model configuration. / 画像生成・360度への拡張・空間の修正は、Nano Banana 3 (`gemini-nano-banana-3`) のInteractions APIを使用します。Model Chain表示も実行時と同じモデル設定を参照します。
* **OpenAI image path / OpenAI画像生成**: GPT Image 2.6 Sunburst/xhigh creates the base image and performs panorama expansion and masked edits. Provider failures stop without an automatic model fallback. / 元画像生成・360°拡張・マスク編集はGPT Image 2.6 Sunburst/xhighを使います。失敗時は自動モデル切替せず、原因を表示して停止します。
* **Viewer and metadata / ビューワーとメタデータ**: The generated equirectangular image can be checked in the built-in Three.js viewer and exported with GPano metadata for 360-degree viewers. / 生成された正距円筒図法画像は内蔵Three.jsビューワーで確認でき、360度ビューア向けにGPanoメタデータ付きで保存できます。

---

## 🌍 Demo Site / デモサイト

> **Demo Link / デモサイト:** [https://furuyan1234.github.io/panoforge/](https://furuyan1234.github.io/panoforge/)

---

## ✨ Features / 機能

### 🧠 Dual-API Architecture / デュアルAPIアーキテクチャ
The system supports both Gemini and OpenAI APIs and lets users select the engine for their task. / 本システムは、Gemini API と OpenAI API の両方をサポートし、用途に応じて切り替えて使用できるデュアルエンジン構造を採用しています。

- **Gemini API (Google)**: Nano Banana 3 (`gemini-nano-banana-3`) generates images and expands source images through the Interactions API. / Nano Banana 3 (`gemini-nano-banana-3`) のInteractions APIで、画像生成と参照画像からのパノラマ拡張を行います。
- **OpenAI API / OpenAIの画像生成**: GPT Image 2.6 Sunburst/xhigh creates and corrects images; no GPT Image 2.0 fallback remains. The selected Vision model analyzes input and continuity. / 生成と補正はGPT Image 2.6 Sunburst/xhighを使います。GPT Image 2.0への切替はありません。選択したVisionモデルが入力と連続性を検査します。

#### ⚠️ OpenAI API Limitations / OpenAI APIモードの限界と注意事項
- **Processing time / 処理時間**: OpenAI expansion includes source analysis, generation, inspection and up to one correction. The app displays a 10-minute limit, and each OpenAI image request has its own **600 seconds (10 minutes)** limit. / OpenAIの拡張では元画像の解析、生成、検査と最大1回の補正を行います。画面上の待ち時間は最大10分です。画像APIの各リクエストは最大10分です。
- **Scene reconstruction / 空間の再構成**: OpenAI Vision describes the source image and the image model draws a new 360° scene from that description. When a defect is limited to the wrap seam, a masked edit repairs that part of the new image. / OpenAIのVisionで元画像を説明し、その内容から新しい360°画像を描きます。つなぎ目だけに不具合があれば、新しい画像の該当部分を画像編集で補正します。
- **Pay-As-You-Go Cost (従量課金)**: Using the OpenAI API incurs usage-based costs. Frequent panorama generation may consume significant API credits. / OpenAI APIは従量課金です。パノラマ生成を頻繁に行うとAPI残高を大きく消費する可能性があります。

#### 🎯 Engine Selection Guide / エンジン選択ガイド

| Use Case / 用途 | Recommended / 推奨 | Reason / 理由 |
|---|---|---|
| **360° panorama from image / 画像→360°変換** | **Gemini** ★ | Direct outpainting preserves original pixel details, art style, and character integrity with minimal distortion. / 直接アウトペインティングにより元画像のピクセル・画風・キャラクターの整合性を高精度に維持。 |
| **360° with characters / キャラクター入り360°** | **Gemini** ★ | OpenAI's text-mediated re-creation cannot accurately maintain character proportions in equirectangular projection. / OpenAIのテキスト経由再構築ではエクイレクタングラー投影でのキャラクター比率維持が困難。 |
| **Text-to-image (Step 1) / テキスト→一枚絵** | Both OK / 両方可 | Both engines produce high-quality results for single image generation. / 一枚絵生成は両エンジンとも高品質。 |
| **Background-only 360° / 背景のみ360°** | Both OK / 両方可 | Environmental scenes (cafés, streets, landscapes) work well with both engines. / 環境シーン（カフェ、街並み、風景等）は両エンジンとも良好。 |

### 🖼️ 2-Stage Generation / 2段階生成
- **Text-to-Image / テキストから画像生成**: Generates a base image from a scene description and style. The OpenAI base image is 1536×1024. / シーンと画風を指定して元画像を生成します。OpenAIで生成する元画像は1536×1024です。
- **Image-to-360° Panorama / 画像から360°パノラマへ拡張**: Uses a generated or dropped reference image to create and inspect a 360° panorama. / 生成画像やドロップした画像をもとに360°パノラマを作り、つながりを検査します。

### 🎬 Massive Scene Presets / 大規模シーンプリセット
- Over **65 pre-built scene descriptions** across 7 categories, allowing one-click scene selection without manual typing. / 7カテゴリ計**65以上のシーンプリセット**を搭載し、手入力なしでワンクリックで選択可能。
- **Categories / カテゴリ**: 🏙️ City/都市・街, 🌿 Nature/自然・風景, 🔮 Fantasy & SF/ファンタジー・SF, 🏠 Interior/室内・建築, ⏳ Historical/時代・歴史, 🌤️ Weather/天候・時間帯
- Scrollable category-organized chip UI with free-text input fallback. / カテゴリ別スクロール式チップUIと自由入力の併用。

### 🎨 Rich Style Presets / 豊富なスタイルプリセット
- **24 art style presets** covering anime, photorealistic, watercolor, oil painting, cyberpunk, Ghibli-style, Shinkai-style, ukiyo-e, vaporwave, and more. / アニメ、フォトリアル、水彩画、油絵、サイバーパンク、ジブリ風、新海誠風、浮世絵、ヴェイパーウェイブ等、**24種のスタイルプリセット**を搭載。
- One-click selection with free-text override. / ワンクリック選択と自由入力の切り替え。

### ✨ Dual AI Suggestions / ダブルAI提案
- **Scene AI Suggestion / シーンAI提案**: AI proposes creative scene descriptions from diverse categories (city, nature, fantasy, historical, etc.). / AIが都市・自然・ファンタジー・歴史等の多様なカテゴリからクリエイティブなシーン説明を提案。
- **Style AI Suggestion / スタイルAI提案**: AI recommends the optimal art style based on the current scene description. / AIが現在のシーン説明に基づいて最適な画風を推薦。

### 🌐 Interactive 360° Viewer / インタラクティブ・ビューワー
- Built-in lightweight and fast viewer powered by **Three.js**. / **Three.js** を搭載した軽量で高速な内蔵ビューワー。
- Supports full omnidirectional view rotation via drag and Field of View (FOV) zoom via mouse wheel. / ドラッグによる全方位の視点移動、マウスホイールによる視野角（FOV）ズーム。
- Supports **Auto-Rotate Mode / 自動回転モード** and **Fullscreen Mode / 全画面モード**.

## Auto AI Model Fallback） / 🧠 Zenith Protocol（AIモデル自動切替

Following the philosophy of Super FURU AI 4-koma System, this system features a robust fallback mechanism (Zenith Protocol) that automatically switches to optimal alternative models upon API errors, rate limits, or safety filter blocks. / APIエラー、利用枠、安全フィルターによる停止時に、同じプロバイダー内の代替モデルへ切り替えるZenith Protocolを備えています。

Image Generation Fallback Pipeline (Gemini)**: / **画像生成
1. `gemini-nano-banana-3` (Nano Banana 3 / Interactions API)

Text Generation Fallback Pipeline**: / **テキスト生成・スタイル提案
- **Gemini**:
  1. `gemini-helium` (Primary / 第一候補)
  2. `gemini-3.6-flash` (Backup / 代替候補)
  3. `gemini-3.5-flash-lite` (Lower-cost fallback / 低コスト候補)
  4. `gemini-3.1-flash-lite` (Fallback / 最終候補)
- **OpenAI**:
  `gpt-6.2-astra` → `gpt-6-astra` → `gpt-6.2-sol` → `gpt-6.1-sol` → `gpt-6.1-terra` → `gpt-6-sol` → `gpt-5.6-sol` → `gpt-5.6-terra` → `gpt-6-luna` → `gpt-5.6-luna` → `gpt-4.1` → `gpt-4.1-mini` → `gpt-4.1-nano` → `gpt-4o`

**OpenAI model selection / OpenAIモデル選択**: All 14 text/vision models are selectable in this order, with Astra at the top and GPT-6 Luna selected by default in development and production. The dropdown appears only while OpenAI is connected, showing the selected model’s description and input/output price per million tokens. Each scene/style suggestion, source-image analysis and spatial check starts from the current selection and falls back only downward; earlier successes never replace that starting model. Separate text and vision statuses show the selected, attempted and adopted models. Image generation uses its existing dedicated image-model chain. / OpenAI接続時だけ14モデルのプルダウンを表示します。Astraを先頭、開発版・公開版ともGPT-6 Lunaを初期選択にし、説明と100万トークン当たりの入力・出力料金を表示します。シーン・スタイル提案、入力画像解析、空間構成確認は毎回選択モデルから開始し、下位にだけ切り替えます。以前の成功モデルが選択を上書きすることはありません。テキストと画像解析それぞれで選択・試行・採用モデルを表示します。画像生成は専用モデルの経路を維持します。

GPT-6 / GPT-5.6 text/vision calls allow up to 120 seconds and use reasoning-compatible completion parameters; legacy GPT-4.1/GPT-4o parameters remain unchanged. Truncated/refused output is rejected and authentication/access/quota failures stop the chain. / GPT-6・GPT-5.6のテキスト・画像解析は推論対応パラメーターと最大120秒に対応します。GPT-4.1・GPT-4oの互換パラメーターを維持し、途中終了・拒否された応答を完成扱いせず、認証・アクセス・利用枠エラーで連続試行を止めます。

---

### 📸 HD Capture & Export / 高解像度キャプチャ
- Instantly capture any viewpoint in Full HD (1920x1080) resolution and save as PNG. / 任意の視点をフルHD (1920x1080) 解像度でキャプチャし、一瞬でPNG保存。
- Direct download of the original 360-degree image (equirectangular format). / 360度元画像（エクイレクタングラー形式）の直接ダウンロード。

### 🌐 GPano XMP Metadata / Google Photos対応
- Saved 360° images embed **GPano XMP metadata** (equirectangular projection tags) directly into the JPEG binary. / 保存される360°画像には**GPano XMPメタデータ**（正距円筒図法タグ）がJPEGバイナリに直接埋め込まれます。
- Google Photos, Facebook, and other platforms automatically open the image in 360° viewer mode. / Google Photos、Facebook等のプラットフォームで自動的に360°ビューワーモードで開かれます。

---

## 🏗️ Unique Architecture Highlights / 固有アーキテクチャの要点

This system is not merely an image generation tool. It is a **spatial rendering engine** designed to correct spatial distortions and build/provide seamless 360-degree environments in real time. / 本システムは単なる画像生成ツールではありません。空間の歪みを補正し、シームレスな360度環境をリアルタイムで構築・提供するための**空間レンダリングエンジン**です。

* **2-Stage Image Expansion Pipeline / 2段階拡張パイプライン**:
  Generate or upload a reference image, then use the selected provider to build an equirectangular panorama. Inspect the wrap seam in the viewer before export. / 参考画像を生成するかアップロードし、選んだAPIで正距円筒のパノラマを作ります。書き出す前にビューワーで左右のつながりを確認できます。
* **Strict Autocomplete Contamination Prevention / 自動入力汚染の完全排除**:
  Implements multi-layered defenses (dynamic `readonly` removal, randomized `name` attributes, delayed DOM clearing) to prevent unwanted strings from mixing into prompts via browser autocomplete. / ブラウザの自動補完によって予期せぬ文字列がプロンプトに混入する問題（UI汚染）を防ぐため、`readonly`属性の動的解除、ランダムな`name`属性、および遅延評価によるDOM強制クリアの多段防御壁を実装しています。
* **Robust Content Policy Handling / コンテンツポリシーのスマート検知**:
  Catches AI-model specific "200 OK responses with missing image data (safety filter blocks)" and provides users with specific guidance rather than generic API errors. / AIモデル特有の「データ欠落を伴う200 OKレスポンス（安全フィルタブロック）」をキャッチし、単なるAPIエラーではなく「ポリシーエラー」としてユーザーに具体的な修正ガイダンスを提供します。

---

## Auto AI Model Fallback） / 🧠 Zenith Protocol（AIモデル自動切替

Following the philosophy of Super FURU AI 4-koma System, this system features a robust fallback mechanism (Zenith Protocol) that automatically switches to optimal alternative models upon API errors, rate limits, or safety filter blocks. / Super FURU AI 4-koma System の思想を踏襲し、APIエラー時や制限到達時、あるいは安全フィルタでのブロック時に自動的に最適な別モデルへフォールバックする仕組み（Zenith Protocol）を搭載しています。

Image Generation Fallback Pipeline (Gemini)**: / **画像生成
1. `gemini-nano-banana-3` (Nano Banana 3 / Interactions API)

Text Generation Fallback Pipeline (Gemini)**: / **テキスト生成・スタイル提案
1. `gemini-helium` (Primary / 第一候補)
2. `gemini-3.6-flash` (Backup / 代替候補)
3. `gemini-3.5-flash-lite` (Lower-cost fallback / 低コスト候補)
4. `gemini-3.1-flash-lite` (Fallback / 最終候補)

---

## 📝 Setup & Launch / セットアップと起動

### 💻 Local Launch (Windows) / ローカルでの起動

1. **Download / ダウンロード**: Download (ZIP) or clone the source code from the repository. / リポジトリからソースコードをダウンロード（ZIP解凍）またはクローンします。
2. **Run / 実行**: Double-click `start_panorama_generator.bat` in the extracted folder. It opens PanoForge in your default browser when the local server is ready. The launcher prepares Node.js on first use. / 展開したフォルダー内の `start_panorama_generator.bat` をダブルクリックします。準備ができると既定のブラウザーでPanoForgeが開きます。初回はバッチがNode.jsを準備します。
3. **Start / 開始**: Required libraries will be installed automatically, and the browser will launch. / 必要なライブラリが自動インストールされ、ブラウザが立ち上がります。

### 🔑 About API Keys / 各種APIキーについて
- A **Gemini API Key** (from Google AI Studio) or an **OpenAI API Key** (starts with `sk-`) is required. / Google AI Studioで取得した **Gemini APIキー**、または **OpenAI APIキー** (`sk-` から始まるもの) が必要です。
- Enter the API key in the settings screen shown immediately after launch. The app detects the provider and checks the key with its model list. Keys without list access remain usable with an unverified status. Re-entering a key for the same provider preserves the source image and open view. / 起動直後に表示される設定画面でAPIキーを入力します。キーの形式からシステムがエンジンを判別し、モデル一覧でキーを確認します。一覧の権限がない場合は「キー未確認」と表示し、AI処理時に確認します。同じ提供元のキーを入れ直すときは、元画像と開いているビューを保持します。
- The API key is **session-limited** (kept in memory only) and is NOT saved in the browser's local storage. / 入力したAPIキーは**セッション限定**（メモリ内のみ保持）であり、ブラウザのローカルストレージ等には一切保存されません。

---

### Build from the command line / ソースから手動でビルドする

For a development build with Node.js installed, install dependencies from both lockfiles and build the app. / Node.jsを使って開発する場合は、ソースの展開先で本体とMCPの依存関係を入れ、ビルドします。

```powershell
npm ci
npm --prefix mcp ci
npm run build
```

## 💻 Tech Stack / 技術スタック

- **Frontend**: Vanilla JS / HTML / CSS (Dark Theme) / フロントエンド：Vanilla JS／HTML／CSS、ダークテーマ。
- **Bundler**: Vite / **ビルドツール**：Vite
- **3D Graphics**: Three.js / **3D描画**：Three.js
- **AI**: Google GenAI SDK (Gemini API) / AI：Google GenAI SDK（Gemini API）。 AIの接続ライブラリです。

---

## ⚖️ Compliance & Legal Stance / 法的遵守について

### Japanese Copyright Law (Article 30-4) / 日本の著作権法（第30条の4）

This project is developed in full compliance with **Article 30-4 of the Japanese Copyright Act**, which allows for the exploitation of copyrighted works for information analysis and technological development of AI. / 本プロジェクトは、日本の著作権法第30条の4（情報解析目的の外での利用）に基づき、技術検証および情報解析を目的として開発されており、法的に適正な範囲内で公開されています。

### Official API Usage / 公式APIの利用

All generations are performed through official provider APIs: **Google Gemini API** or **OpenAI API**, depending on the selected key. The system is designed to respect each provider's applicable usage policy, safety behavior, and Terms of Service. / 本システムの生成処理は、入力されたキーに応じて **Google Gemini API** または **OpenAI API** の公式APIを介して行われます。各プロバイダーの利用ポリシー、安全フィルター、利用規約に従う設計です。

### Original Background Generation / 独自の背景生成

This system generates **original 360-degree panoramic background images** based on user-configured parameters and AI-driven generation. / 利用者の設定とAI生成に基づき、独自の360度パノラマ背景画像を作成します。

* It does not aim to replicate specific existing copyrighted backgrounds or artworks. / 特定の既存の背景や著作物を再現することを目的とはしていません。
* It generates original designs based on user prompts and mathematical constraints (equirectangular projection). / 利用者のプロンプトと正距円筒図法の幾何条件から、独自の設計を生成します。
The system does not aim to imitate a particular background artwork or work. It generates original 360-degree environments from user prompts and AI generation. / 本システムは、特定の背景美術や作品の模倣を目的としたものではありません。ユーザーが設定したプロンプトとAIによる生成に基づき、独自の360度空間デザインを生成します。


## Terms & Output Rights / 利用条件・作品の権利

### MIT license for the app / アプリ本体はMITライセンス

From November 12, 2026, the current source of this app is available under the [MIT License](LICENSE). This applies to the program, bundled prompts and accompanying documentation that FURU has authority to license. / 2026年11月12日より、本アプリの現行ソースを[MITライセンス](LICENSE)で公開します。FURUが許諾権限を持つプログラム、同梱プロンプト、付属文書が対象です。

You may use, copy, modify, merge, publish, distribute, sublicense and sell the software, including paid redistribution, paid services and bundling with paid teaching materials, without individual permission, prior contact or a license fee to FURU. / 利用・複製・改変・結合・公開・配布・再許諾・販売ができます。有料再配布、有料サービスへの組み込み、有料教材への同梱にも、FURUへの個別許可・事前連絡・ライセンス料は不要です。

Include the copyright notice and the MIT permission notice in all copies or substantial portions of the software. The software is provided as is, without warranty, as stated in the license. / ソフトウェアのすべての複製または重要な部分に、著作権表示とMITの許諾表示を含めてください。ソフトウェアは、ライセンスに記載のとおり無保証で現状のまま提供します。

### Your outputs remain yours / 成果物の権利は従来どおり利用者に

Rights in the text, images, comics, audio, video and other works you create remain with you as before. FURU does not acquire rights in your outputs merely because you use this app, and the app's MIT license does not automatically apply to your outputs. / 作成した文章・画像・漫画・音声・動画などの成果物の権利は、従来どおり利用者に帰属します。アプリを使ったことを理由にFURUが成果物の権利を取得することはなく、アプリのMITライセンスが成果物へ自動的に適用されることもありません。

You may publish, sell, monetize and deliver your works without permission, fees or credit to FURU. If an output includes copies or modifications of the app's code or other licensed software, retain the applicable notices for those portions. / 自分の作品は、FURUへの許可・利用料・クレジット表記なしで公開・販売・収益化・納品できます。成果物にアプリのコードなどソフトウェアの複製・改変を含める場合、その部分には該当ライセンスの表示を残してください。

### Third-party materials and services / 第三者の素材・サービス

Third-party code, models, assets, voices, separately bundled projects and external services retain their own licenses and terms. API charges, attribution requirements and rights in source materials must be checked separately. This license does not grant rights that FURU does not hold. / 第三者のコード・モデル・素材・音声、同梱の別プロジェクト、外部サービスには、それぞれのライセンス・利用条件が適用されます。API料金、クレジット義務、入力素材の権利は別途確認してください。FURUが持たない権利をこのライセンスで許諾するものではありません。

### Earlier distributions / 過去の配布物

This change applies to the current source distributed with this MIT license and subsequent versions. Existing release ZIPs are not rewritten; check their attached license. Valid earlier permissions are not revoked. The [previous notices](docs/licenses/previous-notices.md) are retained as history. / 今回の変更は、このMITライセンスを添付した現行ソースと今後の版に適用します。既存のリリースZIPは書き換えていないため、添付のライセンスを確認してください。過去に有効に付与された許諾は取り消しません。[以前の表示](docs/licenses/previous-notices.md)は履歴として残しています。

## Browser security / ブラウザーの安全対策

This update further strengthens security while preserving the existing creation workflow. / 今回の更新では、既存の制作フローを保ちながらセキュリティをさらに強化しました。

The app limits script execution and API connections with Content Security Policy, disables embedded frames and form submissions, and sends no referrer. Open the app directly in its own tab. API keys remain sensitive while in memory; these protections do not guarantee the absence of every vulnerability. Every deployment checks dependencies, source safeguards and the built policy. / CSPでスクリプト実行・API接続先を制限し、埋め込み表示とフォーム送信を禁止、参照元情報を送信しません。アプリは直接タブで開いてください。メモリー内のAPIキーも機密情報であり、すべての脆弱性がないことを保証するものではありません。毎回のデプロイで依存ライブラリ・ソースの防御・ビルド後の設定を検査します。

## AI Manga Creative Suite / AIまんが制作エコシステム

This app is one component in a broader AI-assisted manga and story production workflow. / このアプリは、AIを活用した漫画・物語制作ワークフローの一部です。

### Ecosystem Components / 構成システム

#### 1. Super FURU AI 4-koma System / Super FURU AI 4コマシステム
A system specialized in creating 4-panel manga with AI. / AIを活用した4コマ漫画制作に特化したシステムです。
- [Explanation / 解説](https://note.com/happy_duck780/n/ndf063558c1f5)
- [Demo / デモ](https://furuyan1234.github.io/nano-banana-pro/)
- [Code / コード](https://github.com/FURUYAN1234/nano-banana-pro)

#### 2. AI Story Maker
A tool for generating creative stories and plots using AI. / AIを用いてクリエイティブなストーリーやプロットを生成するツールです。
- [Explanation / 解説](https://note.com/happy_duck780/n/nd3d972922868)
- [Demo / デモ](https://furuyan1234.github.io/story-maker/)
- [Code / コード](https://github.com/FURUYAN1234/story-maker)

#### 3. AI Character Sheet Maker / AIキャラクターシートメーカー
An assistant for designing detailed character sheets and settings. / 詳細なキャラクターシートや設定をデザインするための支援ツールです。
- [Explanation / 解説](https://note.com/happy_duck780/n/neccbebd7d957)
- [Demo / デモ](https://furuyan1234.github.io/character-sheet-maker/)
- [Code / コード](https://github.com/FURUYAN1234/character-sheet-maker)

#### 4. AI Comic Translation Tool / AI漫画翻訳ツール
A tool for translating manga into 10 languages using AI. / AIを使って漫画を10言語に翻訳するツールです。
- [Explanation / 解説](https://note.com/happy_duck780/n/ne462dfc55ec8)
- [Demo / デモ](https://furuyan1234.github.io/comic-translation/)
- [Code / コード](https://github.com/FURUYAN1234/comic-translation)

#### 5. 360° AI Panorama Generator / 360度AIパノラマ生成ツール
A tool that generates seamless 360-degree spatial backgrounds to provide background assets for manga and video. / シームレスな360度空間の背景を生成し、漫画や動画の背景素材として提供するツールです。
- [Explanation / 解説](https://note.com/happy_duck780/n/nb53b121fef88)
- [Demo / デモ](https://furuyan1234.github.io/panoforge/)
- [Code / コード](https://github.com/FURUYAN1234/panoforge)

#### 6. AI Voice Comic Maker / AI音声コミックメーカー
A tool to automatically convert static 4-koma manga into fully voiced animated videos. / 静止画の4コマ漫画をフルボイスの動画に自動変換するツールです。
- [Explanation / 解説](https://note.com/happy_duck780/n/ndc6533c1512f)
- [Code / コード](https://github.com/FURUYAN1234/ai-voice-comic-maker)
---

Developed by **FURU** / 開発：**FURU**

| **Tool / ツール** | **Role / 役割** | **Repository / リポジトリ** |
| --- | --- | --- |
| Super FURU AI 4-koma System / Super FURU AI 4コマシステム | AI 4-panel manga generation / AI 4コマ漫画生成 | [nano-banana-pro](https://github.com/FURUYAN1234/nano-banana-pro) |
| Story Maker | Story and plot generation / 物語・プロット生成 | [story-maker](https://github.com/FURUYAN1234/story-maker) |
| AI Character Sheet Maker / AIキャラクターシートメーカー | Character reference generation / キャラクター資料生成 | [character-sheet-maker](https://github.com/FURUYAN1234/character-sheet-maker) |
| AI Comic Translation Tool / AI漫画翻訳ツール | Manga translation and regeneration / 漫画翻訳・再生成 | [comic-translation](https://github.com/FURUYAN1234/comic-translation) |
| 360° AI Panorama Generator / 360度AIパノラマ生成ツール | 360-degree background generation / 360度背景生成 | [panoforge](https://github.com/FURUYAN1234/panoforge) |
| AI Voice Comic Maker / AI音声コミックメーカー | Voice comic video generation / フルボイス動画化 | [ai-voice-comic-maker](https://github.com/FURUYAN1234/ai-voice-comic-maker) |
| Monogatari Buzz Maker / 物語バズメーカー | Trend research and creative planning / トレンド調査・創作企画 | [viral-radar](https://github.com/FURUYAN1234/viral-radar) · [Guide / 解説](https://note.com/happy_duck780/n/ncc593101d77f) |
| Narration Video Maker / ナレーション動画メーカー | Video generation with narration, subtitles, and BGM / ナレーション・字幕・BGM付き動画生成 | [gemini-narration-studio](https://github.com/FURUYAN1234/gemini-narration-studio) · [Guide / 解説](https://note.com/happy_duck780/n/n97d49c1c98b1) |
| FURU Animation Studio / アニメ制作スタジオ | Animate manga with dialogue, music and sound effects / 漫画の人物を動かし、台詞・劇伴・効果音を合わせる | [GitHub](https://github.com/FURUYAN1234/furu-animation-studio) · [Guide / 解説](https://note.com/happy_duck780/n/nf9a11835069c) |
| FURU Voice Lens | Two-model speaker comparison / 2モデルによる声紋照合 | [GitHub](https://github.com/FURUYAN1234/furu-voice-lens) · [Guide / 解説](https://note.com/happy_duck780/n/n500688eb2cb5) |
| AI Image Bridge / クリスタ用AI画像編集プラグイン | Edit CLIP STUDIO PAINT layers with AI / クリスタのレイヤーをAIで編集 | [GitHub](https://github.com/FURUYAN1234/ai-image-bridge) · [Guide / 解説](https://note.com/happy_duck780/n/n6747a089fce7) |
| MiniMax H3 Video / MiniMax H3動画生成 | T2V, I2V and Ref2V workflows / 文章・開始画像・参照画像から動画生成 | [GitHub](https://github.com/FURUYAN1234/comfyui-h3-workflows) · [Guide / 解説](https://note.com/happy_duck780/n/n15e732b3147b) |
| MiniMax H3 MV / MiniMax H3ミュージックビデオ | Music videos from completed songs / 完成曲からMV制作 | [GitHub](https://github.com/FURUYAN1234/comfyui-h3-workflows) · [Guide / 解説](https://note.com/happy_duck780/n/ne8a84cb6db37) |
| KomaOrbit / 一枚絵から3D構図を探すツール | Explore viewpoints and export images / 視点の調整・画像出力 | [GitHub](https://github.com/FURUYAN1234/comfyui-h3-workflows) · [Guide / 解説](https://note.com/happy_duck780/n/n3f68482d5edd) |
| Long Video AnimeSharp Upscaler / 長尺動画AnimeSharpアップスケーラー | Video upscaling with audio retention / 音声を保持して動画を拡大 | [GitHub](https://github.com/FURUYAN1234/comfyui-long-video-upscaler) · [Guide / 解説](https://note.com/happy_duck780/n/n0f190160e307) |
| Japanese Song Creation / 日本語おまかせ作曲（LM Studio × YuE2） | Lyrics and song creation / 歌詞・歌の制作 | [GitHub](https://github.com/FURUYAN1234/ComfyUI-YuE2-Japanese) · [Guide / 解説](https://note.com/happy_duck780/n/n57df44cf7fd2) |
| Japanese Narration / 日本語おまかせナレーション | Voice consultation and speech synthesis / 声の相談・音声生成 | [GitHub](https://github.com/FURUYAN1234/ComfyUI-Local-Narration-Japanese) · [Guide / 解説](https://note.com/happy_duck780/n/nda7ed302d544) |
| MangaScreen JP / 日本語操作・原寸出力対応版 | Manga lines, fills and screentones / 漫画の線画・ベタ・網点処理 | [GitHub](https://github.com/FURUYAN1234/ComfyUI-MangaScreen-JP) · [Guide / 解説](https://note.com/happy_duck780/n/n5c89a250fb82) |
| AI Usage / 残量（旧：Codex Usage） | Windows AI usage overlay (Codex, Antigravity, Claude, Muse Code) / Codex・Antigravity・Claude・Muse Codeの残量表示ツール | [GitHub / ソースコード](https://github.com/FURUYAN1234/codex-usage-overlay) · [Guide / 解説](https://note.com/happy_duck780/n/n98e53f17d74a) |
| Local Handoff MCP / ローカルの作業引き継ぎ | Resume work between Codex and Antigravity in the same project folder / 同じ作業フォルダーでCodexとAntigravityの作業を引き継ぐ | [GitHub](https://github.com/FURUYAN1234/local-handoff-mcp) · [Guide / 解説](https://note.com/happy_duck780/n/n806c7bc6de94) |
| AI Tracer Nazori-kun / AIトレーサー なぞり君 | Replay inking and original-color fills in a browser / ブラウザーでペン入れと元色の彩色を再生 | [Web app / 公開アプリ](https://furuyan1234.github.io/ai-tracer-nazori-kun/) · [GitHub](https://github.com/FURUYAN1234/ai-tracer-nazori-kun) · [Guide / 解説](https://note.com/happy_duck780/n/n75301de9493a) |

Nano Banana 3 Standard output at 1K / 2K / 4K is USD 0.0336 / 0.0504 / 0.113 per image, plus input and any text/thinking usage. / Nano Banana 3の通常画像出力は1K／2K／4Kで1枚当たり0.0336／0.0504／0.113米ドルです。入力やテキスト・推論の料金は別途かかります（2026年12月9日確認）。 [Gemini official pricing / Gemini公式料金](https://aistudio.google.com/docs/pricing#gemini-nano-banana-3)

## 📋 ChangeLog / 📋 更新履歴

### v1.6.1 (2026-12-27)

Gemini now starts with **Gemini Helium** (`gemini-helium`) for scene and style suggestions. / Gemini利用時はシーンとスタイルの提案に **Gemini Helium**（`gemini-helium`）を最初に使います。

[Standard pricing / 標準料金](https://aistudio.google.com/docs/pricing#gemini-helium) (2026-12-27) — USD per million tokens / 100万トークンあたりの米ドル単価。Input / 入力 $1.50 · Cached input / キャッシュ入力 $0.075 · Output including thinking / 思考を含む出力 $7.50.

### v1.6.0 (2026-12-14)

- Run the Windows launcher again to reopen a matching running app and keep its current server and port. / Windows起動バッチを実行し直すと、稼働中の同じアプリの画面が開き、既存のサーバーとポートを引き続き使えます。

### v1.5.10 (2026-12-12)

- GPT-6.3 Astra (`gpt-6.3-astra`) is an optional entry in the OpenAI model menu. Releases preserve the existing default and automatic model priority. / OpenAIのモデル選択にGPT-6.3 Astra（`gpt-6.3-astra`）を追加しました。既定モデルと従来の自動選択順はそのままです。
- GPT-6.3 Astra Standard rates per million tokens are USD 8 for input, USD 0.40 for cached input and USD 40 for output. For a request above 272,000 input tokens, the entire request uses rates of USD 16, USD 0.80 and USD 60 respectively. / GPT-6.3 Astra の Standard 参考単価は、100万トークンあたり入力 8 米ドル、キャッシュ済み入力 0.40 米ドル、出力 40 米ドルです。入力が 272,000 トークンを超えると、その要求全体に順に 16、0.80、60 米ドルの単価が適用されます。 [Official OpenAI rates / OpenAI公式料金](https://developers.openai.com/api/docs/models/gpt-6.3-astra)
- Published rates were reviewed on December 12, 2026. / 2026年12月12日に公式料金を照合しました。

### v1.5.9 (2026-12-11)

- Gemini can now generate a 360° panorama directly from a scene and style. The viewer opens facing the center of the direct result. / Geminiではシーンと画風から360°を直接生成できます。ビューワーは直接生成した画像の中央を正面にして開きます。

### v1.5.8 (2026-12-09)

- Image creation, panorama expansion and spatial repair use Nano Banana 3 through Gemini Interactions. / 作画・パノラマ拡張・空間の修復にGemini Interactions APIのNano Banana 3を使用します。


### v1.5.7 (2026-12-07)

On Windows, `start_panorama_generator.bat` prepares Node.js, app dependencies and the MCP build. Codex can use the same runtime via the Windows MCP guide.

Windowsでは `start_panorama_generator.bat` がNode.js・アプリの依存関係・MCP接続用のビルドを準備します。CodexもMCP導入ガイドの登録例から同じ実行環境を利用できます。


### v1.5.0 (2026-11-11)

- Removed the GPT Image 2.0 fallback route. GPT Image 2.6 remains the image model; provider failures do not silently switch to the retired model. / GPT Image 2.0への代替経路を除去しました。画像モデルのGPT Image 2.6を維持し、失敗時に旧モデルへ自動切替しません。

### v1.4.9 (2026-11-05)
- OpenAI base-image generation starts with GPT Image 2.6 Sunburst / xhigh. The same model route handles OpenAI 360° expansion and edits. / OpenAIの元画像生成ではGPT Image 2.6 Sunburst / xhighを優先します。360°拡張と部分編集も同じモデル候補を使います。
- OpenAI 360° expansion requests 2048×1024 and checks the finished image across the wrap seam before showing the result. / OpenAIの360°拡張は2048×1024で生成を依頼し、仕上げ後のつなぎ目を検査してから結果を表示します。
- OpenAI corrects a local seam defect with a masked edit and reinspects the result. / OpenAIでつなぎ目だけに不具合があった場合は、その部分を画像編集で補正し、再検査します。

### v1.4.7 (2026-10-27)

- Added GPT-6.1 Terra to the OpenAI text and image analysis selector and Model Chain with standard input/output prices of $1/$5 per million tokens. GPT-6.1 Sol remains the default. / OpenAIの文章・画像解析の選択肢とModel ChainにGPT-6.1 Terraを追加し、通常の入力／出力単価を100万トークン当たり$1／$5と表示します。初期選択はGPT-6.1 Solのままです。

### v1.4.6 (2026-10-07)

- Security: CSP and frame protection, dependency updates, and mandatory release checks. / CSP・埋め込み防御・依存更新・公開前検査を追加。

### v1.4.5 (2026-10-07)

- Gemini images, panorama expansion and Model Chain now use Nano Banana 2.1 / Interactions. Browser requests omit the unsupported SDK revision header. / Gemini画像生成・パノラマ拡張・Model ChainをNano Banana 2.1へ更新し、ブラウザー通信を妨げるSDKヘッダーを除きました。
- API key entry and dialog changes reset visibility to masked; the reveal button remains available. / APIキーの入力と画面開閉では伏せ字へ戻し、確認用の表示ボタンは保持します。

### v1.4.4 (2026-10-04)

Clarify free personal, business and commissioned use and monetization of users' own outputs. Paid redistribution, paid services based on the app and bundling with paid information products require prior written permission. Valid prior grants and third-party terms remain available. / 個人・業務・受託制作での無料利用と、自分の投稿・作品の収益化を明確化。アプリ本体の有料再配布・有料サービス化・有料商材への同梱は事前許可制です。過去の有効な許諾と第三者の条件は保持します。

### v1.4.3 (2026-10-01)

- **[OpenAI Text / Vision]** All 11 models are selectable with GPT-6 Luna as the default. Each text/vision call starts from the selection and moves downward, with selected/attempted/adopted status and prices. / シーン・スタイル提案と画像解析に11モデルの選択を追加しました。GPT-6 Lunaを既定とし、選択モデルから下位への切り替え、試行・採用の表示、説明・料金表示に対応します。
- **[Response Validation / 応答検証]** Reject incomplete/refused output and stop authentication, access and quota retry cascades. / 途中終了・拒否の応答を拒否し、認証・アクセス・利用枠エラーによる連続再試行を止めます。

### v1.4.2 (2026-09-16)

- **[OpenAI image fallback / OpenAI画像フォールバック]** GPT Image 2.5 Sunburst/xhigh is now the primary OpenAI image model. Retry-eligible failures fall back to GPT Image 2.0/high within the existing shared 600-second limit. / OpenAI画像生成の優先モデルをGPT Image 2.5 Sunburst/xhighに変更しました。リトライ対象の失敗時は、従来の共有600秒上限内でGPT Image 2.0/highに切り替えます。

### v1.4.1 (2026-07-22)

- **[Release Guard / リリースガード]** The standard `npm run deploy` path now runs the release preflight first, and the preflight derives the required bilingual notes from the current package version. A Pages deployment therefore stops before publication when the version badge, current README wording, provider-isolation guard, or the corresponding bilingual release notes are missing. / 標準の `npm run deploy` は必ず先にリリース事前検査を実行し、事前検査は現在の package version から必要な英日併記リリースノートを導出します。そのため、版表示・現行READMEの表記・プロバイダ分離ガード・対応する英日リリースノートのいずれかが欠ける場合、Pages公開前に停止します。

### v1.4.0 (2026-07-22)

- **[Fix / Provider Isolation]** A provider change now clears every image, panorama, viewer, and retry reference, so a Gemini-created image cannot be continued through OpenAI or the reverse. Model Chain now labels each fallback as provider-local and states explicitly that Gemini and OpenAI never cross-fallback. / プロバイダ変更時に素材・パノラマ・ビューワー・再試行参照をすべて消去し、Geminiで作成した画像をOpenAIで継続する、またはその逆を防止しました。Model Chainもプロバイダ内フォールバックであることを明示します。

### v1.3.9 (2026-07-22)

- **[Feature / Verified API Flow]** Added the spatial-ledger panorama routine: bounded scene inventory, ledger-guided panorama prompting, semantic continuity QA, one fail-closed regeneration, and the existing seam repair/viewer handoff. Gemini and OpenAI completed real browser/API runs; the OpenAI route completed Vision analysis, `gpt-image-2` panorama generation, seam repair, and a 1536x1024 viewer check. / 空間台帳、意味的QA、最大1回のフェイルクローズ補正、既存シーム修復・ビューワー連携を追加。GeminiとOpenAIの実APIブラウザ実行で確認済みです。
- **[Reliability]** Aligned the OpenAI overlay timeout with the `gpt-image-2` request timeout at 600 seconds (10 minutes), so the UI no longer preempts a still-valid long-running image job. / OpenAI画像ジョブのUI待機上限をリクエスト上限と同じ600秒（10分）に統一しました。
- **[Docs]** Documented the routine, its scene-continuity contract, QA boundary, OpenAI re-creation limitation, and required final viewer inspection. / 連続性の契約、QA境界、OpenAI再生成の制約、最終ビューワー確認をREADMEに明記しました。

### v1.3.8 (2026-06-19)
- Updated Gemini image generation to `gemini-3.1-flash-image` Primary with `gemini-2.5-flash-image` compatibility fallback. Because 360° generation may not always be stable on the newest model alone, the compatibility fallback remains. / **[Fallback Chain]** Gemini画像生成を `gemini-3.1-flash-image` Primary + `gemini-2.5-flash-image` 互換フォールバックに更新しました。360度生成は最新モデルだけでは安定しない可能性があるため、互換フォールバックは維持しています。
- Updated text suggestion and vision analysis to `gpt-4.1` -> `gpt-4.1-mini` -> `gpt-4.1-nano` -> `gpt-4o`, and synced `gpt-image-2` generation with `output_format: png` and a 600-second timeout. / **[OpenAI]** テキスト提案・画像解析を `gpt-4.1` -> `gpt-4.1-mini` -> `gpt-4.1-nano` -> `gpt-4o` に更新し、`gpt-image-2` 生成は `output_format: png` と600秒タイムアウトに同期しました。

### v1.3.7 (2026-05-31)
- Fixed a synchronization bug where the header status dot's title and aria-label remained "Unconnected" after a successful API connection. It now accurately reflects Gemini or OpenAI connection states. / **[Bugfix]** API接続後、ヘッダーのステータスドットの表示（title / aria-label）が「未接続」のまま残る不整合を修正し、Gemini/OpenAIそれぞれの接続状態が正しく反映されるように改善しました。
- Moved the API key input inside a form, added `type="button"` to the toggle button, and added an Enter key submit handler to resolve browser and Playwright DOM warnings. / **[Bugfix]** APIキー入力欄をform内に移動し、表示トグルボタンに `type="button"` を追加。またEnterキー送信時のハンドラーを追加し、ブラウザおよびPlaywrightでのDOM警告を解消しました。

### v1.3.6 (2026-05-30)
- Added AI Model Fallback Chain Viewer. Click "⚙ Model Chain" in the header to view all API model configurations and priorities in plain text, with clipboard copy support and revision history. / **[Feature]** AIモデルフォールバックチェーンビューア機能を追加。ヘッダーの「⚙ Model Chain」ボタンからモーダルを開き、全APIモデルの構成・優先順位をプレーンテキストで表示・クリップボードにコピー可能。更新履歴セクションも搭載。
- Synced Zenith Protocol model names in README to the current panorama.js configuration. / **[Docs]** README内のZenith Protocolセクションのモデル名を現在の panorama.js の構成に同期し、最新化しました。

### v1.3.5 (2026-05-28)
- **[Fix / Deploy]** OpenAIでのつなぎ目修正およびGeminiでのオリジナル画像維持機能の復元を完了し、ゴミファイルや固有名詞等の最終監査に合格した正式版をデプロイしました。 / Finalized fix for panorama seams, restored original image preservation in Gemini mode, and passed all junk file and proper noun audits. Deployed production version.

### v1.3.3 (2026-05-28)
- Completely cleaned up and standardized model list configurations by removing hallucinated model names (e.g. gemini-3.1, gemini-2.5, gpt-4.1) and syncing to stable production models. / **[Model Sanitization]** 過去の自動化・実験の痕跡として残存していた「実在しない架空のプレビューモデル名（gemini-3.1, gemini-2.5, gpt-4.1 等）」をコードおよびドキュメントから完全に排除し、現在実在する安定モデル（gemini-2.0-flash, gpt-4o 等）に正常化。

### v1.3.2 (2026-05-28)
- Implemented the "Split-Swap-Blend" pipeline to automatically repair seam distortions and cuts at the left-right edges of 360° panoramas. Ensures fully seamless spatial backgrounds by pixel-blending the seam on a canvas. / **[Feature]** 360°画像の両端接合部における歪み・切れ目を自動修復する「Split-Swap-Blend（分割・スワップ・ピクセルブレンド）パイプライン」を実装。Geminiで生成されたパノラマ画像のシームをキャンバス上でピクセルフェザー補間することで、完全につなぎ目のない空間背景を実現。

### v1.3.4 (2026-05-28)
- **[Model Sanitization / Deploy]** Completely removed remaining legacy/hallucinated model names from documentation to ensure absolute system stabilization, and executed production deploy. / ドキュメント内に残存していた架空のプレビューモデル名を完全に排除し、正式版デプロイを行いました。

### v1.3.1 (2026-05-26)
- Completed final bug checks, audits, and cleanup of temp files and sensitive information. Stable production release. / **[Feature]** バグチェック、およびゴミファイル・個人情報・他プロジェクト固有名詞の完全な監査とクリーンアップを完了。安定性を向上させたプロダクションリリース。

### v1.3.0 (2026-05-25)
- [Feature] Published the production version with Gemini API compatibility updates, request-specific timeouts for both providers, and Three.js viewer fixes for texture disposal, hidden rendering loops, OrbitControls cleanup and capture flicker. / **[Feature]** プロダクション環境への正式デプロイ。Gemini API非推奨化対応、両APIタイムアウト動的制御、およびThree.jsビューワーのメモリ・リソースリーク（GPUテクスチャ解放漏れ、非表示時の描画ループ継続、OrbitControlsの破棄漏れ、キャプチャ時の画面チラツキ）の修正がすべて適用された安定版を公開。
- Enhanced Gemini panorama expansion with 5-point visual consistency checks and element preservation rules to prevent AI from adding unintended objects or changing art style across the panorama. / **[Improve]** Gemini 360°パノラマ拡張プロンプトに「5点視覚統一チェック」（画風・ライティング・コントラスト・彩度・色温度）と「元画像に存在しない要素の追加禁止」ルールを導入。スパースな空間が勝手に家具で埋められる問題と、パノラマの片側だけ画風が変わる問題を改善。
- Added art style analysis and character description instructions to OpenAI Vision prompt, fixing issues where anime art style was lost and characters were omitted during image-to-360° conversion. / **[Improve]** OpenAI Vision解析プロンプトにアートスタイル分析とキャラクター描写指示を追加。画像ドロップ→360°変換時にアニメ画風がフォトリアルに変わる問題と、人物キャラクターが消失する問題を修正。
- Fixed OpenAI image generation timeout from 60s to 300s (5 minutes) to match gpt-image-2's actual generation time. The 60s value was incorrectly set when timeouts were introduced in v1.2.6. / **[Bugfix]** OpenAI画像生成（gpt-image-2）のタイムアウトが60秒に設定されていたバグを修正。公式の生成時間（2〜5分）に合わせて300秒（5分）に変更。v1.2.6で導入されたタイムアウト制御の設定値ミスが原因。

### v1.2.9 (2026-05-25)
- [Bugfix] Disposed OrbitControls explicitly when destroying the viewer to prevent internal event-listener leaks. / **[Bugfix]** Three.js ビューワーの破棄（`destroy()` 実行）時において、`OrbitControls` が明示的に解放（`dispose()`）されておらず、内部イベントリスナーがメモリリークを引き起こすバグを修正しました。
- [Bugfix] Used renderer.setSize(..., false) to prevent temporary canvas CSS resizing and severe layout flicker during high-resolution capture. / **[Bugfix]** 高解像度キャプチャの実行時に、CanvasのCSSスタイルサイズが一瞬変更されることで画面レイアウトが崩れて激しくチラつく表示バグを、`renderer.setSize(..., false)` の指定により解決しました。

### v1.2.8 (2026-05-25)
- [Bugfix] Released the previous material.map texture on a new load to prevent retained GPU allocations and browser-tab crashes. / **[Bugfix]** Three.js 3Dビューワーにおいて、新規ロード時に古いテクスチャオブジェクト（`material.map`）が明示的に解放されずにGPUメモリ上に残り続け、ブラウザタブクラッシュを招くメモリリークバグを修正しました。
- [Bugfix] Stopped the requestAnimationFrame rendering loop after returning from the viewer to the settings screen, avoiding unnecessary CPU/GPU use. / **[Bugfix]** ビューワーを閉じて元の設定画面に戻った際にも、裏で 3D レンダリングループ（`requestAnimationFrame`）が回り続け、無駄なCPU/GPUリソースを消費し続けるリークバグを修正しました。

### v1.2.7 (2026-05-25)
- [Bugfix] Updated IMAGE_MODELS to the then-current image models, including gemini-2.0-flash, to resolve 404 failures from retired Gemini models. / **[Bugfix]** 廃止された旧Gemini画像生成モデルの404エラーを解消するため、`IMAGE_MODELS` の優先リストを最新モデル（`gemini-2.0-flash` 等）に更新しました。
- [Bugfix] Replaced the uniform 25-second timeout with request-specific limits, allowing 60 seconds for image generation. / **[Bugfix]** 前回の25秒一律タイムアウトにより画像生成がタイムアウト失敗する不整合を解消するため、タイムアウト制御をリクエストタイプに応じて動的化（画像生成時は60秒に自動延長）しました。

### v1.2.6 (2026-05-25)
- [Feature] Added timeouts to all OpenAI requests: 25 seconds for text/vision, 60 seconds for image generation and 30 seconds for downloads. / **[Feature]** OpenAI APIの全リクエストに対してもタイムアウト制御（テキスト・ビジョン: 25秒、画像生成: 60秒、ダウンロード: 30秒）を導入し、両APIにおける網羅的なフリーズ対策を適用しました。

### v1.2.5 (2026-05-25)
- [Feature] Updated scene/style text-generation priorities to gemini-2.0-flash and gemini-flash-latest, with alternatives including gemini-1.5-pro. / **[Feature]** Gemini API非推奨化対応として、テキスト生成（シーン/スタイル提案）の優先モデルを `gemini-2.0-flash` / `gemini-flash-latest` に更新し、フォールバック先に `gemini-1.5-pro` などを配置。
- [Feature] Added a 25-second timeout and automatic alternate-model attempts after timeouts or exceptions to avoid indefinite waiting during API calls. / **[Feature]** API呼び出し中のフリーズを防ぐため、25秒のタイムアウト制御を追加し、タイムアウトや例外発生時には自動でフォールバックモデルへ移行して再試行する仕組みを導入。

### v1.2.4 (2026-05-23)
- Implemented OpenAI model optimization and fallback chains for both text and vision requests. / **[Feature]** OpenAI APIのモデル最適化およびテキスト・ビジョンの双方へのフォールバックチェーンを実装。
  - Text generation fallback: `gpt-4o` -> `gpt-4o-mini`. / テキスト生成（スタイル提案、シーン提案）: `gpt-4o` -> `gpt-4o-mini` のフォールバックチェーンを導入。
  - Vision analysis fallback: `gpt-4o` -> `gpt-4o-mini`. / 画像解析（Vision）: `gpt-4o` -> `gpt-4o-mini` のフォールバックチェーンを導入。
  - Improved resilience against temporary API failures and optimized to prioritize fast, cost-efficient models. / API一時障害時の耐障害性を向上させ、高速・低コストなモデルを優先的に利用するよう最適化しました。
- Updated OpenAI generation expected time to 2-5 minutes and implemented a 5-minute timeout. / **[Improve]** OpenAIモードでの完了予測時間案内を「約2〜4分」から「約2〜5分」に改め、5分タイムアウト処理（内部タイマー）を導入。

### v1.2.3 (2026-05-19)
- Renamed the top-right API settings button to "API Switch" for clarity. / **[Improve]** 右上のAPI設定ボタンの表示名を「API切替」に変更し、役割をより明確にしました。

### v1.2.2 (2026-05-18)
- Added zombie node process cleanup in the startup batch file to prevent port conflict errors on launch. / **[Bugfix]** 起動時のポート競合エラーを防ぐため、バッチファイル（`start_panorama_generator.bat`）にゾンビプロセス（Node.js）のクリーンアップ処理を追加。

### v1.2.1 (2026-05-18)
- Implemented Dual-API Architecture, officially supporting OpenAI API (DALL-E 3 & GPT-4o) alongside Gemini. Automatically detects key format and switches UI/backend logic. / **[Feature]** Dual-API アーキテクチャを実装。Gemini APIに加えて **OpenAI API (DALL-E 3 & GPT-4o)** を公式サポート。APIキーの形式 (`sk-`) を自動判別し、UIとバックエンドロジックをシームレスに切り替えます。
- Added a processing timer and clear wait-time annotations (2-5 minutes) for OpenAI mode generation and expansion. / **[Feature]** OpenAIモード（DALL-E 3）での画像生成・拡張時に、2〜5分の待機時間を示すタイマーと明確な案内を表示するようUIを改善。
- Separated the API engine status badge and the settings button in the top right header for better visibility. / **[Improve]** メイン画面右上の「API設定」ボタンを改修し、現在のエンジン（Gemini/OpenAI）を表示するバッジと、設定を開くボタンを完全に分離して視認性を向上。
- Revamped API Key Modal UI with Smart Gate design (status indicator color change, usage-based billing warning). / **[Improve]** APIキー入力モーダルのUIを刷新。他アプリと共通のスマートゲート仕様（状態インジケータ色変更、従量課金警告）を導入。
- Major README rewrite to highlight Dual-API architecture, clearly documenting OpenAI API pay-as-you-go costs and the "re-creation" limitations of DALL-E 3 panorama expansion. / **[Document]** READMEを大幅に加筆・修正。Dual-APIアーキテクチャの解説を強化し、OpenAI API利用時の「従量課金」および「パノラマ拡張における再構築（近似生成）仕様」の注意事項を明記。

### v1.1.5 (2026-05-18)
- Fixed startup batch file name. / **[Bugfix]** 起動バッチファイル名を修正 (start_panorama_generator.bat)

### v1.1.4 (2026-05-15)
- Optimized processing step display to dynamically switch between normal image generation and 360° panorama expansion. / **[Improve]** 処理中の進行状況（ステップ）表示を動的生成方式に変更し、通常画像生成時と360°パノラマ拡張時の表示を適正化しました。
- Removed height constraint on 360° preview to display the full equirectangular panoramic strip correctly. / **[Improve]** 360°プレビュー画像の表示制限を撤廃し、2:1比率のワイドストリップとして自然に表示されるように修正。
- Unified 360° image download from the main menu to save as JPEG with GPano XMP metadata and timestamped filenames. / **[Improve]** メニュー画面の「ダウンロード」ボタンからも、GPano XMPメタデータ付きのJPEG形式で360°パノラマ画像を保存できるように統一（タイムスタンプ付きファイル名）。
- Removed panorama-related instructions from the Step 1 prompt to ensure the initial generated image uses a standard, non-distorted composition. / **[Bugfix]** テキストからの初回画像生成（Step 1）で誤って360°風の歪んだ画像が生成されてしまう問題を防ぐため、プロンプトからパノラマ関連の指示を削除し、通常の構図で出力されるように修正。

### v1.1.3 (2026-05-14)
- Fixed an issue where the AI suggestion feature would leak the AI's internal thought process into the input field by tightening the prompt and adding post-processing logic to extract only the final output. / **[Bugfix]** AI提案機能（シーン/スタイル）において、一部のAIモデル（Gemini 2.0/2.5等）が思考プロセス（Chain of Thought）を出力してしまい入力窓に混入する問題を修正。プロンプトの厳格化と後処理ロジックの追加により、最終的な提案内容のみを抽出するように改善しました。

### v1.1.2 (2026-05-14)
- Improved content policy error messages to clarify that retrying might succeed due to safety filter false positives. / **[Improve]** ユーザーの混乱を防ぐため、安全フィルタによるブロック時のエラーダイアログで「そのままリトライで成功する可能性がある」旨を明記するように修正。

### v1.1.1 (2026-05-14)
- Added version badges to the main header and API settings modal for better visibility. / **[Feature]** アプリタイトルの横とAPI設定モーダルのヘッダーに現在のバージョンを示すバッジ（vX.Y.Z）を表示。UIの利便性と管理性を向上。

### v1.1.0 (2026-05-14)
- Major prompt engineering overhaul for 360° panorama expansion. Seamless left-right edge connection is now enforced as the absolute top priority with detailed technical constraints for equirectangular projection. / **[Major]** 360°パノラマ拡張プロンプトを大幅強化。左右端のシームレス接続を「最優先事項」として明示し、equirectangular投影の数学的制約（360°ラップ、極点歪み、バレル歪曲）を技術的に詳述。つなぎ目の見えるパノラマ生成を大幅に改善。
- Text-to-image generation prompt now optimized for wide-angle composition suitable for 360° conversion. / **[Improve]** テキスト→画像生成プロンプトも360°変換を前提とした広角構図に最適化。

### v1.0.9 (2026-05-14)
- Added GPano XMP metadata injection into JPEG binary on 360° image save. Images now auto-open in 360° viewer on Google Photos, Facebook, etc. / **[Feature]** 360°画像保存時にGPano XMPメタデータをJPEGバイナリに埋め込む機能を実装。Google Photos、Facebook等で自動的に360°ビューワーが起動する形式で出力。
- Changed output format from PNG to JPEG (95% quality) to support XMP metadata embedding. / **[Change]** 保存形式をPNGからJPEG (95%品質) に変更。XMPメタデータ埋め込みのため。

### v1.0.8 (2026-05-14)
- Replaced proprietary style names (Ghibli, Shinkai) with generic descriptions for compliance. / **[Fix]** スタイルプリセットから固有名詞（「ジブリ風」「新海誠風」）を削除し、一般的な表現（「手描きアニメ風」「光彩写実アニメ」）に置換。商標・著作権のコンプライアンス対応。

### v1.0.7 (2026-05-14)
- Added read-only viewer mode for pre-existing 360° images. Hides the save button to prevent quality-degraded re-saves; capture function remains available. / **[Feature]** 既存の360°画像をビューワーで開いた際、「360°画像を保存」ボタンを非表示にするリードオンリーモードを実装。元画像の劣化コピー保存を防止し、キャプチャ保存のみ有効に。

### v1.0.6 (2026-05-14)
- Massively expanded scene presets to 65+ across 7 categories for one-click generation. / **[Feature]** シーンプリセットを7カテゴリ計65個以上に大幅拡充（都市・街、自然・風景、ファンタジー・SF、室内・建築、時代・歴史、天候・時間帯）。ポチポチ選ぶだけで生成可能に。
- Doubled style presets to 24 (added Ghibli, Shinkai, vaporwave, ink wash, Art Nouveau, etc.). / **[Feature]** スタイルプリセットを24種に倍増（ジブリ風、新海誠風、ヴェイパーウェイブ、水墨画、アールヌーヴォー等を追加）。
- Added Scene AI suggestion button for creative scene proposal. / **[Feature]** シーンAI提案ボタンを追加。AIがランダムなシーン説明を提案。
- Removed temporary scripts and Vite template leftovers. / **[Cleanup]** 不要な一時スクリプトおよびViteテンプレート残骸を削除。

### v1.0.5 (2026-05-14)
- Added scene preset chips, free input textarea, and AI suggestion button. / **[Feature]** シーンの説明にプリセットチップ＋自由入力窓＋AI提案ボタンのUIを追加。
- Implemented style AI suggestion based on scene description. / **[Feature]** スタイルAI提案機能を実装。シーンに基づいて最適なスタイルをAIが推薦。

### v1.0.4 (2026-05-14)
- **[Docs]** AI Manga Creative Suite / AIまんが制作エコシステムの項目にNoteの解説リンクを追加し、一覧を最新化しました。 / Updated the Ecosystem list and added the Note explanation link.
- Updated repository description and topic tags. / **[Docs]** リポジトリのAbout欄にトピックタグを付与し、説明文を更新しました。

### v1.0.3 (2026-05-14)
- Fixed documentation formatting. / **[Docs]** ドキュメントフォーマットの修正と更新を行いました。

### v1.0.0 - v1.0.2 (2026-05-13)
- Initial releases of 360° AI Panorama Generator. / **[Feature]** 360° AI Panorama Generator の初版およびバグフィックス版をリリース。Gemini 2.0 Flash APIを利用したシームレスな360度パノラマ背景の生成と、Three.jsによるインタラクティブビューワー、Zenith Protocolによるフォールバック機構を搭載。

The stop button stays at the upper right, above the processing screen. Reserved top space separates it from the header and model controls at narrow widths. / 停止ボタンは画面右上に固定し、処理画面の前面に表示します。上部に専用の余白を確保し、狭い画面でもヘッダーやモデル設定と重ねません。

Model descriptions and prices wrap below the selector without widening the header; GPT-6 Luna is included in the layout checks. / モデル説明・料金は選択欄の下で折り返し、ヘッダーを横へ押し広げません。GPT-6 Lunaを含めて配置を確認しています。

Emergency stop is hidden on the initial API setup/start screen, with no reserved stop space. After starting the workspace it stays at the upper right (20px top / 12px right), above the reserved header area. It remains reachable if settings are open during active work. / 初期のAPI設定・未起動画面では緊急停止と専用余白を表示しません。起動後の作業画面では上20px・右12pxの右上に固定し、ヘッダーと重ならない余白を確保します。作業中に設定を開いても停止操作へ届きます。

## CLIP Drop / 習作・ベータ版

クリスタの .clip を SVG・PSD・PNG に変換するWindows用の習作です。 / An experimental Windows converter for Clip Studio Paint files.

- [GitHub](https://github.com/FURUYAN1234/clip-drop) · [note](https://note.com/happy_duck780/n/n8a38199a75db)

[AI Manga Creative Suite overview / AIまんが制作エコシステムの全体案内](https://note.com/happy_duck780/n/nbdf826604ce7)


### FURU Terminal Tidy / Windowsの補助窓を整理

Keep quiet helper consoles in the notification area while jobs continue. / 実行中の処理を止めずに、静かな補助窓を通知領域に収納できます。

[GitHub](https://github.com/FURUYAN1234/furu-terminal-tidy) · [Guide and experiment / 使い方と実験](https://note.com/happy_duck780/n/n77bd4ec04e70)
