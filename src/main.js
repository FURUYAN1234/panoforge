import { connectFuruMcp, mcpAppError } from './mcp-connection.js';
import { createAiOperationManager, abortable } from './lib/aiOperation.js';
// ============================================
// 360° AI Panorama Generator - メインエントリーポイント
// API起動時モーダル + 2段階生成 + インラインビューワー
// ============================================

import './style.css';
import { PanoramaEngine } from './panorama.js';
import { PanoramaViewer } from './viewer.js';
import { canvasImageBlob, imageDataAsPng, saveImageBlob } from './lib/image-download.js';
import { FallbackChainViewer } from './components/FallbackChainViewer.js';
import { OPENAI_IMAGE_TIMEOUT_SECONDS } from './lib/processing-timeout.js';
import { resetGenerationStateForProviderChange } from './lib/provider-session.js';
import { OPENAI_MODELS, getOpenAIModel, formatOpenAIModelPrice, formatOpenAIModelRouteStatus } from './lib/openai-models.js';

const engine = new PanoramaEngine();
function finishAiOperation(operation, api) {
  if (!operation.isCurrent()) return;
  if (!operation.signal.aborted) {
    engine.lastSuccessImageModel = api.lastSuccessImageModel;
    engine.lastSuccessTextModel = api.lastSuccessTextModel;
    if (engine.credentialStatus === 'unverified' && api.credentialStatus === 'verified') {
      engine.credentialStatus = 'verified';
      renderApiKeyStatus();
    }
  }
  operation.finish();
}
const aiOperations = createAiOperationManager(() => {
  syncEmergencyWorkspace();
  const button = document.getElementById('stop-ai');
  for (const id of ['api-settings-btn','openai-model-select']) { const control=document.getElementById(id); if(control)control.disabled=aiOperations.state().active; }
  if (button) { const current=aiOperations.state(); button.disabled=!current.active; button.textContent=current.stopped?'AI通信を中断済み':'AI通信を強制切断'; }
});
function syncEmergencyWorkspace() {
  const ready=engine.isReady() || aiOperations.state().active;
  const button=document.getElementById('stop-ai');
  if (button) button.hidden=!ready;
}
document.getElementById('stop-ai')?.addEventListener('click',()=>aiOperations.stop());

let pendingEnginePrototype = null;
function applyPendingEngineUpdate() {
  if (!pendingEnginePrototype || !dom.processingOverlay.classList.contains('hidden')) return;
  Object.setPrototypeOf(engine, pendingEnginePrototype);
  pendingEnginePrototype = null;
  console.info('Development engine updated; current session and source image retained.');
}
if (import.meta.hot) {
  import.meta.hot.accept('./panorama.js', updated => {
    if (!updated?.PanoramaEngine) return;
    pendingEnginePrototype = updated.PanoramaEngine.prototype;
    applyPendingEngineUpdate();
  });
}
let viewer = null;

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const dom = {
  apiSettingsBtn: $('#api-settings-btn'),
  apiStatusText: $('#api-status-text'),
  apiKeyStatus: $('#api-key-status'),
  apiModalOverlay: $('#api-modal-overlay'),
  apiModalClose: $('#api-modal-close'),
  apiKeyForm: $('#api-key-form'),
  apiKeyInput: $('#api-key-input'),
  apiKeyToggle: $('#api-key-toggle'),
  iconEyeOff: $('#icon-eye-off'),
  iconEyeOn: $('#icon-eye-on'),
  apiKeyFeedback: $('#api-key-feedback'),
  apiKeyWarning: $('#api-key-warning'),
  apiModalApply: $('#api-modal-apply'),
  openaiModelPanel: $('#openai-model-panel'),
  openaiModelSelect: $('#openai-model-select'),
  openaiModelDescription: $('#openai-model-description'),
  openaiModelPrice: $('#openai-model-price'),
  openaiTextModelStatus: $('#openai-text-model-status'),
  openaiVisionModelStatus: $('#openai-vision-model-status'),
  openaiVisionNote: $('#openai-vision-note'),
  processingTimer: $('#processing-timer'),

  inputCard: $('#input-card'),
  tabs: $$('.tab'),
  tabDrop: $('#drop-zone'),
  tabGenerate: $('#generate-zone'),
  dropArea: $('#drop-area'),
  fileInput: $('#file-input'),
  scenePrompt: $('#scene-prompt'),
  sceneChips: $$('.scene-chip'),
  sceneAiBtn: $('#scene-ai-btn'),
  styleChips: $$('.chip'),
  styleInput: $('#style-input'),
  styleAiBtn: $('#style-ai-btn'),
  directGroup: $('#gemini-direct'),
  directBtn: $('#direct-btn'),
  generateImageBtn: $('#generate-image-btn'),
  // Step 1 プレビュー: 生成画像
  previewSection: $('#preview-section'),
  previewImage: $('#preview-image'),
  previewLabel: $('#preview-label'),
  clearPreview: $('#clear-preview'),
  dlGenerated: $('#dl-generated'),
  // 360°拡張ボタン
  generateBtn: $('#generate-btn'),
  // Step 2 プレビュー: 360°パノラマ
  panoPreviewSection: $('#pano-preview-section'),
  panoPreviewImage: $('#pano-preview-image'),
  dlPanorama: $('#dl-panorama'),
  openViewerBtn: $('#open-viewer-btn'),
  // 処理中 / エラー
  processingOverlay: $('#processing-overlay'),
  processingTitle: $('#processing-title'),
  processingSub: $('#processing-sub'),
  progressSteps: $('#progress-steps'),
  errorOverlay: $('#error-overlay'),
  errorTitle: $('#error-title'),
  errorMessage: $('#error-message'),
  errorRetry: $('#error-retry'),
  errorDismiss: $('#error-dismiss'),
  // ビューワー
  viewerSection: $('#viewer-section'),
  btnBack: $('#btn-back'),
  btnAutoRotate: $('#btn-auto-rotate'),
  btnFullscreen: $('#btn-fullscreen'),
  btnCapture: $('#btn-capture'),
  viewerSaveStatus: $('#viewer-save-status'),
  btnSaveOriginal: $('#btn-save-original'),
  resolutionInfo: $('#resolution-info'),
  zoomInfo: $('#zoom-info'),
  compass: $('#compass'),
  panoDetectOverlay: $('#pano-detect-overlay'),
  panoDetectImage: $('#pano-detect-image'),
  panoOpenViewer: $('#pano-open-viewer'),
  panoUseSource: $('#pano-use-source'),
};

const state = {
  activeTab: 'drop',
  inputImageBase64: null,
  inputImageMime: null,
  // 360°パノラマデータ（生成画像とは分離して保持）
  panoBase64: null,
  panoMime: null,
  panoDataUrl: null,
  // その他
  lastAction: null,
  appLocked: false,
  pendingPanoDataUrl: null,
  pendingPanoFile: null,
  isDirectView: false, // 既存360°画像を直接表示中（保存ボタン非表示）
  generatedDataUrl: null, // 生成画像のDataURL保持
  activeProvider: null,
};

// ============================
// Fallback Chain Viewer 初期化
// ============================
for (const model of OPENAI_MODELS) {
  const option = document.createElement('option');
  option.value = model.id;
  option.textContent = model.label;
  dom.openaiModelSelect.appendChild(option);
}
dom.openaiModelSelect.value = engine.selectedOpenAIModelId;
updateOpenAIModelDetails();
dom.openaiModelSelect.addEventListener('change', () => {
  engine.setOpenAIModel(dom.openaiModelSelect.value);
  updateOpenAIModelDetails();
  dom.openaiTextModelStatus.textContent = '';
  dom.openaiVisionModelStatus.textContent = '';
});
engine.onOpenAIModelRoute = (event) => {
  dom.openaiModelSelect.disabled = aiOperations.state().active || engine.openAIRouteCount > 0;
  const text = formatOpenAIModelRouteStatus(event);
  if (text) {
    const target = event.workflow === 'vision' ? dom.openaiVisionModelStatus : dom.openaiTextModelStatus;
    target.textContent = text;
  }
};

function updateOpenAIModelDetails() {
  dom.openaiModelDescription.textContent = getOpenAIModel(engine.selectedOpenAIModelId).description;
  dom.openaiModelPrice.textContent = formatOpenAIModelPrice(engine.selectedOpenAIModelId);
}

const viewerBtn = document.createElement('button');
viewerBtn.type = 'button';
viewerBtn.textContent = 'Model Chain';
viewerBtn.className = 'header-control model-chain-btn';
viewerBtn.addEventListener('click', () => {
  const chainViewer = new FallbackChainViewer();
  chainViewer.open();
});

document.querySelector('.header-right')?.prepend(viewerBtn);

// ============================
// 起動時: APIモーダル自動表示 + autocomplete汚染クリア
// ============================
// ブラウザautocompleteを即時+遅延で強制排除
dom.styleInput.value = '';
// A verified local session can unlock the form before the last timer fires.
for (const delay of [100, 500, 1500]) {
  setTimeout(() => {
    if (state.appLocked && !state.activeProvider) dom.styleInput.value = '';
  }, delay);
}
dom.apiModalOverlay.classList.remove('hidden');
dom.apiKeyInput.focus();
setAppLocked(true);

function setAppLocked(locked) {
  state.appLocked = locked;
  dom.inputCard.classList.toggle('locked', locked);
}

// ============================
// APIキー管理
// ============================
let apiKeyCheckPending = false;

function setApiKeyVisible(visible = false) {
  dom.apiKeyInput.type = visible ? 'text' : 'password';
  dom.iconEyeOff.classList.toggle('hidden', visible);
  dom.iconEyeOn.classList.toggle('hidden', !visible);
  dom.apiKeyToggle.setAttribute('aria-pressed', String(visible));
  dom.apiKeyToggle.setAttribute('aria-label', visible ? 'APIキーを隠す' : 'APIキーを表示');
}

function openApiSettings() {
  setApiKeyVisible();
  dom.apiModalOverlay.classList.remove('hidden');
  dom.apiKeyInput.focus();
}

function closeApiSettings() {
  setApiKeyVisible();
  if (state.appLocked || apiKeyCheckPending) return;
  dom.apiModalOverlay.classList.add('hidden');
  syncEmergencyWorkspace();
}

function renderApiKeyStatus() {
  const provider = engine.activeEngine === 'openai' ? 'OpenAI' : 'Gemini';
  const status = engine.credentialStatus;
  const descriptions = {
    unconfigured: '未接続',
    verified: `${provider} API キー確認済み`,
    unverified: `${provider} API キー未確認。モデル一覧の権限がないため、AI処理時に確認します。`,
    rejected: `${provider} API キー要確認`,
  };
  const text = {
    unconfigured: '未接続',
    verified: `Engine: ${provider}`,
    unverified: `${provider} · キー未確認`,
    rejected: `${provider} · キー要確認`,
  };
  dom.apiStatusText.textContent = text[status];
  dom.apiKeyStatus.title = descriptions[status];
  dom.apiKeyStatus.setAttribute('aria-label', descriptions[status]);
  dom.apiKeyStatus.classList.toggle('connected', status === 'verified');
  dom.apiKeyStatus.classList.toggle('openai', status === 'verified' && provider === 'OpenAI');
  dom.apiKeyStatus.classList.toggle('key-unverified', status === 'unverified');
  dom.apiSettingsBtn.classList.toggle('connected', status === 'verified');
}

function handleRejectedApiKey(error) {
  if (error?.code !== 'API_KEY_REJECTED') return false;
  engine.rejectApiKey();
  renderApiKeyStatus();
  dom.apiKeyFeedback.textContent = `${error.message} 元の画像と設定は保持しています。`;
  dom.apiKeyFeedback.className = 'api-feedback error';
  openApiSettings();
  updateButtons();
  return true;
}

dom.apiSettingsBtn.addEventListener('click', openApiSettings);
dom.apiModalClose.addEventListener('click', closeApiSettings);
dom.apiModalOverlay.addEventListener('click', event => {
  if (event.target === dom.apiModalOverlay) closeApiSettings();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !dom.apiModalOverlay.classList.contains('hidden')) closeApiSettings();
});

// Reset before native insertion, with input as a fallback for autofill and IME.
dom.apiKeyInput.addEventListener('paste', () => setApiKeyVisible());
dom.apiKeyInput.addEventListener('beforeinput', () => setApiKeyVisible());
dom.apiKeyInput.addEventListener('input', () => {
  setApiKeyVisible();
  const val = dom.apiKeyInput.value.trim();
  dom.apiModalApply.disabled = apiKeyCheckPending || !val;
  dom.apiKeyFeedback.textContent = '';
  dom.apiKeyFeedback.className = 'api-feedback';
  dom.apiKeyWarning.classList.toggle('hidden', !val.startsWith('sk-'));
});

dom.apiKeyToggle.addEventListener('click', () => {
  setApiKeyVisible(dom.apiKeyInput.type === 'password');
});

dom.apiKeyForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!dom.apiModalApply.disabled) dom.apiModalApply.click();
});

dom.apiModalApply.addEventListener('click', async () => {
  setApiKeyVisible();
  const key = dom.apiKeyInput.value.trim();
  if (!key || apiKeyCheckPending || aiOperations.state().active) return;
  apiKeyCheckPending = true;
  const applyLabel = dom.apiModalApply.textContent;
  dom.apiModalApply.textContent = 'APIキーを確認中…';
  dom.apiModalApply.disabled = true;
  dom.apiKeyInput.disabled = true;
  dom.apiKeyToggle.disabled = true;
  dom.apiKeyFeedback.textContent = '';
  dom.apiKeyFeedback.className = 'api-feedback';
  let applied = false;

  try {
    const previousProvider = state.activeProvider;
    const provider = await engine.connectApiKey(key);
    if (previousProvider && previousProvider !== provider) resetProviderGenerationSession();
    state.activeProvider = provider;
    dom.openaiModelPanel.classList.toggle('hidden', provider !== 'openai');
    dom.openaiVisionNote.classList.toggle('hidden', provider !== 'openai');
    if (provider !== 'openai') {
      dom.openaiTextModelStatus.textContent = '';
      dom.openaiVisionModelStatus.textContent = '';
    }
    renderApiKeyStatus();
    setAppLocked(false);
    dom.apiKeyInput.value = '';
    dom.apiKeyWarning.classList.add('hidden');
    applied = true;
  } catch (error) {
    dom.apiKeyFeedback.textContent = error.message;
    dom.apiKeyFeedback.className = 'api-feedback error';
  } finally {
    apiKeyCheckPending = false;
    dom.apiModalApply.textContent = applyLabel;
    dom.apiModalApply.disabled = !dom.apiKeyInput.value.trim();
    dom.apiKeyInput.disabled = false;
    dom.apiKeyToggle.disabled = false;
    if (applied) closeApiSettings();
    updateButtons();
  }
});

function resetProviderGenerationSession() {
  resetGenerationStateForProviderChange(state);
  dom.previewImage.src = '';
  dom.previewSection.classList.add('hidden');
  dom.panoPreviewImage.src = '';
  dom.panoPreviewSection.classList.add('hidden');
  dom.fileInput.value = '';
  dom.viewerSection.classList.add('hidden');
  dom.inputCard.classList.remove('hidden');
  if (viewer) {
    viewer.destroy();
    viewer = null;
  }
  updateButtons();
}


// ============================
// タブ切り替え
// ============================
dom.tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    if (state.appLocked) return;
    const target = tab.dataset.tab;
    state.activeTab = target;
    dom.tabs.forEach(t => t.classList.toggle('active', t.dataset.tab === target));
    dom.tabDrop.classList.toggle('active', target === 'drop');
    dom.tabGenerate.classList.toggle('active', target === 'generate');
    updateButtons();
  });
});

// ============================
// シーンチップ → テキストエリアに反映
// ============================
dom.sceneChips.forEach(chip => {
  chip.addEventListener('click', () => {
    dom.sceneChips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    dom.scenePrompt.value = chip.dataset.scene;
    updateButtons();
  });
});

// シーン入力窓の変更時にチップの選択を解除
dom.scenePrompt.addEventListener('input', () => {
  const val = dom.scenePrompt.value.trim();
  dom.sceneChips.forEach(c => {
    c.classList.toggle('active', c.dataset.scene === val);
  });
  updateButtons();
});

// AIシーン提案ボタン
dom.sceneAiBtn.addEventListener('click', async () => {
  if (!engine.isReady()) return;
  if (aiOperations.state().active) return;
  const operation=aiOperations.begin();
  const api=engine.forOperation(operation);
  dom.sceneAiBtn.disabled = true;
  dom.sceneAiBtn.textContent = '⏳ 考え中...';
  try {
    const suggestion = await abortable(api.suggestScene(), operation.signal);
    operation.check();
    dom.scenePrompt.value = suggestion;
    dom.sceneChips.forEach(c => c.classList.remove('active'));
    updateButtons();
  } catch (e) {
    if (operation.signal.aborted || handleRejectedApiKey(e)) return;
    console.error('シーン提案エラー:', e);
  } finally {
    if (!operation.isCurrent()) return;
    finishAiOperation(operation, api);
    updateButtons();
    dom.sceneAiBtn.textContent = '✨ AI提案';
  }
});

// ============================
// スタイルチップ → 入力窓に反映
// ============================
dom.styleChips.forEach(chip => {
  chip.addEventListener('click', () => {
    dom.styleChips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    dom.styleInput.value = chip.dataset.style;
    updateButtons();
  });
});

// スタイル入力窓の変更時にチップの選択を解除
dom.styleInput.addEventListener('focus', () => dom.styleInput.removeAttribute('readonly'));
dom.styleInput.addEventListener('input', () => {
  const val = dom.styleInput.value.trim();
  dom.styleChips.forEach(c => {
    c.classList.toggle('active', c.dataset.style === val);
  });
  updateButtons();
});

// AIスタイル提案ボタン
dom.styleAiBtn.addEventListener('click', async () => {
  const scene = dom.scenePrompt.value.trim();
  if (!scene || !engine.isReady()) return;
  if (aiOperations.state().active) return;
  const operation=aiOperations.begin();
  const api=engine.forOperation(operation);
  dom.styleAiBtn.disabled = true;
  dom.styleAiBtn.textContent = '⏳ 考え中...';
  try {
    const suggestion = await abortable(api.suggestStyle(scene), operation.signal);
    operation.check();
    dom.styleInput.value = suggestion;
    dom.styleChips.forEach(c => c.classList.remove('active'));
    updateButtons();
  } catch (e) {
    if (operation.signal.aborted || handleRejectedApiKey(e)) return;
    console.error('スタイル提案エラー:', e);
  } finally {
    if (!operation.isCurrent()) return;
    finishAiOperation(operation, api);
    updateButtons();
    dom.styleAiBtn.textContent = '✨ AI提案';
  }
});

// ============================
// ドラッグ＆ドロップ
// ============================
['dragenter', 'dragover'].forEach(evt => {
  dom.dropArea.addEventListener(evt, (e) => { e.preventDefault(); e.stopPropagation(); dom.dropArea.classList.add('drag-over'); });
});
['dragleave', 'drop'].forEach(evt => {
  dom.dropArea.addEventListener(evt, (e) => { e.preventDefault(); e.stopPropagation(); dom.dropArea.classList.remove('drag-over'); });
});
dom.dropArea.addEventListener('drop', (e) => {
  if (e.dataTransfer.files.length > 0) handleFile(e.dataTransfer.files[0]);
});
dom.dropArea.addEventListener('click', () => dom.fileInput.click());
dom.fileInput.addEventListener('change', () => {
  if (dom.fileInput.files.length > 0) handleFile(dom.fileInput.files[0]);
});

function handleFile(file) {
  if (!file.type.startsWith('image/')) {
    showError('無効なファイル', '画像ファイル（PNG, JPG, WebP）を選択してください。');
    return;
  }
  if (file.size > 20 * 1024 * 1024) {
    showError('ファイルサイズ超過', '20MB以下の画像を使用してください。');
    return;
  }
  const reader = new FileReader();
  reader.onload = (e) => {
    const dataUrl = e.target.result;
    const img = new Image();
    img.onload = () => {
      const ratio = img.width / img.height;
      // 2:1比率 + 十分な解像度 → 360°画像と判断して直接ビューワーで開く
      if (ratio >= 1.9 && ratio <= 2.1 && img.width >= 1024) {
        openDirectViewer(dataUrl);
      } else {
        setInputImage(dataUrl, file, '入力画像');
      }
    };
    img.src = dataUrl;
  };
  reader.readAsDataURL(file);
}

function setInputImage(dataUrl, file, label) {
  state.inputImageMime = file ? file.type : 'image/png';
  state.inputImageBase64 = dataUrl.split(',')[1];
  state.generatedDataUrl = dataUrl; // ダウンロード用に保持
  dom.previewImage.src = dataUrl;
  dom.previewLabel.textContent = label || '📁 入力画像';
  dom.previewSection.classList.remove('hidden');
  updateButtons();
}

// プレビュークリア（生成画像 + 360°パノラマ両方をクリア）
dom.clearPreview.addEventListener('click', () => {
  state.inputImageBase64 = null;
  state.inputImageMime = null;
  state.generatedDataUrl = null;
  state.panoBase64 = null;
  state.panoMime = null;
  state.panoDataUrl = null;
  dom.previewImage.src = '';
  dom.previewSection.classList.add('hidden');
  dom.panoPreviewImage.src = '';
  dom.panoPreviewSection.classList.add('hidden');
  dom.fileInput.value = '';
  if (engine.activeEngine === 'openai') {
    dom.openaiVisionNote.classList.remove('hidden');
  }
  updateButtons();
});

// タイムスタンプ生成（YYYYMMDDHHmmss 14桁）
function getTimestamp() {
  const now = new Date();
  const pad = (n, d = 2) => String(n).padStart(d, '0');
  return `${now.getFullYear()}${pad(now.getMonth()+1)}${pad(now.getDate())}${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
}

// 生成画像ダウンロード（PNG）
dom.dlGenerated.addEventListener('click', () => {
  if (!state.generatedDataUrl) return;
  const filename = `AI_Panorama_normal_generated_image_${getTimestamp()}.png`;
  downloadPng(state.generatedDataUrl, filename);
});

// 360°パノラマダウンロード（XMPメタデータ付きJPEG）
dom.dlPanorama.addEventListener('click', () => {
  if (!state.panoDataUrl) return;
  download360AsJpegWithXMP(state.panoDataUrl);
});

// パノラマプレビューからビューワーを開く
dom.openViewerBtn.addEventListener('click', () => {
  if (!state.panoDataUrl) return;
  openPanoInViewer(state.panoDataUrl, false);
  if (dom.panoPreviewSection.dataset.source === 'text') viewer.facePanoramaCenter();
});

async function downloadPng(dataUrl, filename) {
  try {
    saveImageBlob(await imageDataAsPng(dataUrl), filename);
  } catch (error) {
    showError('PNGを保存できませんでした', error.message, false);
  }
}

// 360°画像: GPano XMPメタデータ付きJPEGとしてダウンロード
async function buildPanoramaJpeg(dataUrl) {
  const image = new Image();
  image.src = dataUrl;
  await image.decode();
  const canvas = document.createElement('canvas');
  canvas.width = image.width;
  canvas.height = image.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Unable to encode panorama.');
  ctx.drawImage(image, 0, 0);
  const blob = await canvasImageBlob(canvas, 'image/jpeg', 0.95);
  const jpeg = new Uint8Array(await blob.arrayBuffer());
  return {
    blob: new Blob([injectXMPIntoJPEG(jpeg, buildGPanoXMP(image.width, image.height))], { type: 'image/jpeg' }),
    width: image.width,
    height: image.height,
  };
}

async function download360AsJpegWithXMP(dataUrl) {
  try {
    const { blob } = await buildPanoramaJpeg(dataUrl);
    saveImageBlob(blob, `AI_Panorama_360_generated_image_${getTimestamp()}.jpg`);
  } catch (error) {
    showError('360°画像を保存できませんでした', error.message, false);
  }
}

// GPano XMPメタデータパケットを構築
function buildGPanoXMP(width, height) {
  return [
    '<?xpacket begin="\ufeff" id="W5M0MpCehiHzreSzNTczkc9d"?>',
    '<x:xmpmeta xmlns:x="adobe:ns:meta/">',
    '  <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">',
    '    <rdf:Description rdf:about=""',
    '      xmlns:GPano="http://ns.google.com/photos/1.0/panorama/"',
    `      GPano:ProjectionType="equirectangular"`,
    `      GPano:UsePanoramaViewer="True"`,
    `      GPano:FullPanoWidthPixels="${width}"`,
    `      GPano:FullPanoHeightPixels="${height}"`,
    `      GPano:CroppedAreaImageWidthPixels="${width}"`,
    `      GPano:CroppedAreaImageHeightPixels="${height}"`,
    `      GPano:CroppedAreaLeftPixels="0"`,
    `      GPano:CroppedAreaTopPixels="0" />`,
    '  </rdf:RDF>',
    '</x:xmpmeta>',
    '<?xpacket end="w"?>',
  ].join('\n');
}

// JPEG バイナリの APP1 セグメントに XMP データを注入
function injectXMPIntoJPEG(jpegData, xmpString) {
  const nsStr = 'http://ns.adobe.com/xap/1.0/';
  const nsEncoded = new TextEncoder().encode(nsStr);
  const nsBytes = new Uint8Array(nsEncoded.length + 1); // +1 for null terminator
  nsBytes.set(nsEncoded);

  const xmpBytes = new TextEncoder().encode(xmpString);
  const segmentDataLen = 2 + nsBytes.length + xmpBytes.length;

  const app1 = new Uint8Array(2 + 2 + nsBytes.length + xmpBytes.length);
  app1[0] = 0xFF;
  app1[1] = 0xE1;
  app1[2] = (segmentDataLen >> 8) & 0xFF;
  app1[3] = segmentDataLen & 0xFF;
  app1.set(nsBytes, 4);
  app1.set(xmpBytes, 4 + nsBytes.length);

  // SOI (先頭2バイト: FF D8) の直後に APP1 を挿入
  const output = new Uint8Array(jpegData.length + app1.length);
  output.set(jpegData.subarray(0, 2));
  output.set(app1, 2);
  output.set(jpegData.subarray(2), 2 + app1.length);

  return output;
}

// テキスト/スタイル入力変更時
// scenePrompt inputは上のシーンチップ連動ハンドラで既に処理済み

// ============================
// 360°画像: 直接ビューワーで開く（ダイアログ不要）
// ============================
// 旧ダイアログは廃止。2:1画像は自動的にビューワーモードで開く。

// レガシーイベント（HTMLに要素が残っている場合のセーフガード）
dom.panoOpenViewer?.addEventListener('click', () => {
  dom.panoDetectOverlay?.classList.add('hidden');
  if (state.pendingPanoDataUrl) openDirectViewer(state.pendingPanoDataUrl);
});

dom.panoUseSource?.addEventListener('click', () => {
  dom.panoDetectOverlay.classList.add('hidden');
  setInputImage(state.pendingPanoDataUrl, state.pendingPanoFile, '入力画像（360°）');
});

function openDirectViewer(dataUrl) {
  if (!viewer) {
    viewer = new PanoramaViewer('viewer-container');
    viewer.init();
    viewer.onRotationChange = updateCompass;
    viewer.onZoomChange = updateZoomInfo;
    viewer.onResolutionLoad = updateResInfo;
  }
  viewer.loadPanorama(dataUrl);
  // 既存360°画像は保存ボタンを非表示（元画像は手元にあるため再保存不要）
  state.isDirectView = true;
  dom.btnSaveOriginal.classList.add('hidden');
  dom.inputCard.classList.add('hidden');
  dom.viewerSection.classList.remove('hidden');
  setTimeout(() => window.dispatchEvent(new Event('resize')), 100);
}

// パノラマプレビューからビューワーを開く汎用関数
function openPanoInViewer(dataUrl, isDirect) {
  if (!viewer) {
    viewer = new PanoramaViewer('viewer-container');
    viewer.init();
    viewer.onRotationChange = updateCompass;
    viewer.onZoomChange = updateZoomInfo;
    viewer.onResolutionLoad = updateResInfo;
  }
  viewer.loadPanorama(dataUrl);
  state.isDirectView = isDirect;
  dom.btnSaveOriginal.classList.toggle('hidden', isDirect);
  dom.inputCard.classList.add('hidden');
  dom.viewerSection.classList.remove('hidden');
  // The previous form can be much taller than the viewer on small screens.
  window.scrollTo({ top: 0, behavior: 'instant' });
  setTimeout(() => window.dispatchEvent(new Event('resize')), 100);
}

// ============================
// ボタン状態更新
// ============================
function updateButtons() {
  const hasApi = engine.isReady();
  // テキスト生成タブ：画像生成ボタン
  const hasPrompt = dom.scenePrompt.value.trim().length > 0;
  const hasStyle = dom.styleInput.value.trim().length > 0;
  dom.generateImageBtn.disabled = !(hasApi && hasPrompt && hasStyle);
  const gemini = engine.activeEngine === 'gemini';
  dom.directGroup.classList.toggle('hidden', !gemini);
  $('#gemini-tip').classList.toggle('hidden', !gemini || state.activeTab !== 'drop');
  dom.directBtn.disabled = !gemini || dom.generateImageBtn.disabled || aiOperations.state().active;
  dom.generateImageBtn.lastElementChild.textContent = gemini ? '元画像を生成して構図を確認' : 'まず画像を生成';
  dom.styleAiBtn.disabled = !(hasApi && hasPrompt);
  dom.sceneAiBtn.disabled = !hasApi;

  // 360°拡張ボタン
  const hasInput = state.inputImageBase64 !== null;
  dom.generateBtn.disabled = !(hasApi && hasInput);
  dom.generateBtn.classList.toggle('hidden', gemini && state.activeTab === 'generate' && !hasInput);
}

// ============================
// Step 1: テキスト→画像生成
// ============================
dom.generateImageBtn.addEventListener('click', () => executeImageGeneration());

async function executeImageGeneration(forMcp = false) {
  const prompt = dom.scenePrompt.value.trim();
  const style = dom.styleInput.value.trim();
  if (!prompt || !style) return;
  if (aiOperations.state().active) return;
  const operation=aiOperations.begin();
  const api=engine.forOperation(operation);

  const isOpenAI = engine.activeEngine === 'openai';
  const subText = isOpenAI ? '画像を生成しています...\n（※OpenAIモードでは最大10分かかることがあります）' : 'AIがシーンを描画しています...';

  state.lastAction = () => executeImageGeneration();
  // 画像生成は1ステップのみ
  showProcessing('画像生成中...', subText, [
    { id: 'gen', label: '🎨 画像生成' }
  ], isOpenAI);
  setStepState('gen', 'active');

  try {
    const onProgress = (step, detail) => {
      operation.check();
      if (step === 'generate') {
        dom.processingSub.textContent = subText;
      } else if (step === 'fallback') {
        dom.processingSub.textContent = `モデル切替中: ${detail || '再試行'}...`;
      }
    };

    const result = await abortable(api.generateImage(prompt, style, onProgress), operation.signal);
    setStepState('gen', 'done');
    await sleep(300);
    operation.check();
    hideProcessing();

    // 生成画像をStep 1プレビューにセット（Step 2とは分離）
    const dataUrl = `data:${result.mimeType};base64,${result.base64}`;
    state.inputImageMime = result.mimeType;
    state.inputImageBase64 = result.base64;
    state.generatedDataUrl = dataUrl;
    dom.previewImage.src = dataUrl;
    dom.previewLabel.textContent = '🎨 生成された画像';
    dom.previewSection.classList.remove('hidden');
    updateButtons();
    return dataUrl;

  } catch (error) {
    if (operation.signal.aborted) { if (operation.isCurrent()) hideProcessing(); return; }
    if (handleRejectedApiKey(error)) {
      hideProcessing();
      if (forMcp) throw error;
      return;
    }
    console.error('画像生成エラー:', error);
    hideProcessing();
    if (error.isContentPolicy || (error.message && error.message.includes('content_policy'))) {
      showError(
        '⛔ コンテンツポリシー制限',
        'AIの安全フィルタにより画像生成がブロックされました。\n※誤検知の場合もあります。そのままリトライすると成功することがあります。'
      );
    } else {
      const msg = error.message ? error.message : 'サーバーが混雑しているか、一時的な問題が発生しています。\n少し時間をおいてリトライしてください。';
      showError('画像生成に失敗しました', msg);
    }
    if (forMcp) throw error;
  } finally { if (operation.isCurrent()) { hideProcessing(); finishAiOperation(operation, api); updateButtons(); } }
}

// ============================
// Step 2: 画像→360°パノラマ拡張
// ============================
dom.generateBtn.addEventListener('click', () => executePanoramaExpansion());

dom.directBtn.addEventListener('click', () => executePanoramaExpansion(false, true));

async function executePanoramaExpansion(forMcp = false, direct = false) {
  const scene = dom.scenePrompt.value.trim();
  const style = dom.styleInput.value.trim();
  if (direct ? engine.activeEngine !== 'gemini' || !scene || !style : !state.inputImageBase64) return;
  if (aiOperations.state().active) return;
  const operation=aiOperations.begin();
  const api=engine.forOperation(operation);
  state.lastAction = () => executePanoramaExpansion(false, direct);
  const isOpenAI = engine.activeEngine === 'openai';
  const subText = isOpenAI ? '入力画像を分析しています...\n（※OpenAIモードでは最大10分かかることがあります）' : '入力画像を分析しています...';

  if (direct) {
    showProcessing('文章から360°を直接生成中', '元画像を介さずに全周を描きます。', [
      { id: 'generate', label: 'Nano Banana 3 で全周を生成' },
      { id: 'seamfix', label: '2:1に調整' },
      { id: 'qa', label: '全景と背面の検査' },
      { id: 'render', label: 'ビューワー準備' },
    ]);
  } else {
    showProcessing('パノラマ拡張中...', subText, [
      { id: 'analyze', label: '🔍 画像分析' },
      { id: 'generate', label: '🌐 360°拡張生成' },
      { id: 'seamfix', label: isOpenAI ? '🔧 つなぎ目の準備・補正' : '🔧 つなぎ目の調整（Split-Swap・ブレンド）' },
      ...(isOpenAI ? [{ id: 'qa', label: '🔎 360°画像とつなぎ目の検査' }] : []),
      { id: 'render', label: '💻 ビューワー準備' },
    ], isOpenAI);
  }

  try {
    const onProgress = (step, detail) => {
      operation.check();
      if (step === 'normalize') {
        setStepState('generate', 'done');
        setStepState('seamfix', 'active');
        dom.processingSub.textContent = '全周を残して2:1に整えています…';
      } else if (step === 'analyze') {
        setStepState('analyze', 'active');
      } else if (step === 'generate') {
        setStepState('analyze', 'done');
        setStepState('generate', 'active');
        setStepState('seamfix', 'pending');
        setStepState('qa', 'pending');
        dom.processingSub.innerHTML = isOpenAI 
          ? 'AIが360°背景を生成しています...<br>（※OpenAIモードでは最大10分かかることがあります）'
          : 'AIが360°背景を生成しています...';
        if (direct) dom.processingSub.textContent = detail
          ? '検査で見つかった問題をもとに再生成しています（1/1）…'
          : 'Nano Banana 3 が文章から直接描いています…';
      } else if (step === 'splitswap') {
        setStepState('generate', 'done');
        setStepState('seamfix', 'active');
        dom.processingSub.textContent = '画像の左右端を中央に移動しています...';
      } else if (step === 'inpaint') {
        dom.processingSub.textContent = 'つなぎ目の色をなじませています...';
      } else if (step === 'restore') {
        dom.processingSub.textContent = '画像を復元中...';
      } else if (step === 'repair') {
        setStepState('qa', 'pending');
        setStepState('seamfix', 'active');
        dom.processingSub.textContent = '検査で見つかったつなぎ目を画像編集で補正しています...';
      } else if (step === 'qa') {
        setStepState('seamfix', 'done');
        setStepState('qa', 'active');
        dom.processingSub.textContent = '完成画像と左右のつながりを確認しています...';
      } else if (step === 'fallback') {
        dom.processingSub.textContent = `モデル切替中: ${detail || '再試行'}...`;
      }
    };

    const task = direct
      ? api.generateDirectPanorama(scene, style, onProgress)
      : api.expandToPanorama(state.inputImageBase64, state.inputImageMime, onProgress);
    const result = await abortable(task, operation.signal);

    setStepState('seamfix', 'done');
    setStepState('qa', 'done');
    setStepState('render', 'active');
    dom.processingSub.textContent = '360°ビューワーを構築中...';

    const dataUrl = `data:${result.mimeType};base64,${result.base64}`;

    // 360°パノラマデータを状態に保存（生成画像とは分離）
    state.panoBase64 = result.base64;
    state.panoMime = result.mimeType;
    state.panoDataUrl = dataUrl;

    // Step 2 プレビューにパノラマ画像をセット
    dom.panoPreviewSection.dataset.source = direct ? 'text' : 'image';
    dom.panoPreviewSection.querySelector('h3').textContent = direct ? '360°パノラマ（直接生成）' : '🌐 360°パノラマ画像';
    dom.panoPreviewImage.src = dataUrl;
    dom.panoPreviewSection.classList.remove('hidden');

    // ビューワーも準備
    if (!viewer) {
      viewer = new PanoramaViewer('viewer-container');
      viewer.init();
      viewer.onRotationChange = updateCompass;
      viewer.onZoomChange = updateZoomInfo;
      viewer.onResolutionLoad = updateResInfo;
    }
    viewer.loadPanorama(dataUrl);

    await sleep(500);
    operation.check();
    setStepState('render', 'done');
    await sleep(300);
    operation.check();
    hideProcessing();
    if (direct) dom.panoPreviewSection.scrollIntoView({ block: 'nearest' });
    return dataUrl;

  } catch (error) {
    if (operation.signal.aborted) { if (operation.isCurrent()) hideProcessing(); return; }
    if (handleRejectedApiKey(error)) {
      hideProcessing();
      if (forMcp) throw error;
      return;
    }
    console.error(direct ? 'パノラマ直接生成エラー:' : 'パノラマ拡張エラー:', error);
    hideProcessing();
    if (error.code === 'panorama_quality_rejected') {
      showError('360°画像の品質検査で停止しました', error.message);
      if (error.panorama) {
        $('#quality-panorama').src = `data:${error.panorama.mimeType};base64,${error.panorama.base64}`;
        const seam = $('#quality-seam');
        if (error.seamView) seam.src = `data:${error.seamView.mimeType};base64,${error.seamView.base64}`;
        else seam.removeAttribute('src');
        seam.parentElement.classList.toggle('hidden', !error.seamView);
        $('#quality-diagnostics').classList.remove('hidden');
      }
    } else if (error.isContentPolicy || (error.message && error.message.includes('content_policy'))) {
      showError(
        '⛔ コンテンツポリシー制限',
        'AIの安全フィルタによりパノラマ生成がブロックされました。\n※誤検知の場合もあります。そのままリトライすると成功することがあります。'
      );
    } else {
      const msg = error.message ? error.message : 'サーバーが混雑しているか、一時的な問題が発生しています。\n少し時間をおいてリトライしてください。';
      showError('パノラマ生成に失敗しました', msg);
    }
    if (forMcp) throw error;
  } finally { if (operation.isCurrent()) { hideProcessing(); finishAiOperation(operation, api); updateButtons(); } }
}

// ============================
// ビューワーコントロール
// ============================
dom.btnBack.addEventListener('click', hideViewer);
dom.btnAutoRotate.addEventListener('click', () => {
  if (!viewer) return;
  const isOn = viewer.toggleAutoRotate();
  dom.btnAutoRotate.classList.toggle('active', isOn);
});
dom.btnFullscreen.addEventListener('click', () => viewer?.toggleFullscreen());
async function saveFromViewer(button, save) {
  if (!viewer || button.disabled) return;
  button.disabled = true;
  dom.viewerSaveStatus.textContent = '保存ファイルを準備しています。';
  dom.viewerSaveStatus.classList.remove('save-error');
  try {
    await save(viewer);
    dom.viewerSaveStatus.textContent = 'ダウンロードを開始しました。';
  } catch (error) {
    dom.viewerSaveStatus.textContent = `保存できませんでした。${error.message}`;
    dom.viewerSaveStatus.classList.add('save-error');
  } finally {
    button.disabled = false;
  }
}
dom.btnCapture.addEventListener('click', () => saveFromViewer(dom.btnCapture, view => view.captureView(1920, 1080)));
dom.btnSaveOriginal.addEventListener('click', () => saveFromViewer(dom.btnSaveOriginal, view => view.downloadOriginal()));

function updateCompass(degrees) {
  if (dom.compass) dom.compass.style.transform = `rotate(${-degrees}deg)`;
}
function updateZoomInfo(percent) {
  if (dom.zoomInfo) dom.zoomInfo.textContent = `${percent}%`;
}
function updateResInfo(w, h) {
  if (dom.resolutionInfo) dom.resolutionInfo.textContent = `${w}×${h}`;
}

// ============================
// ビューワー表示/非表示
// ============================
function showViewer() {
  // AI生成経由 → 保存ボタンを表示
  state.isDirectView = false;
  dom.btnSaveOriginal.classList.remove('hidden');
  dom.inputCard.classList.add('hidden');
  dom.viewerSection.classList.remove('hidden');
  setTimeout(() => window.dispatchEvent(new Event('resize')), 100);
}

function hideViewer() {
  dom.viewerSection.classList.add('hidden');
  dom.inputCard.classList.remove('hidden');
  if (viewer) {
    viewer.destroy();
    viewer = null;
  }
}

// ============================
// 処理中 / エラー表示
// ============================
// 処理中オーバーレイ: ステップを動的に生成
let currentSteps = {};
let processingTimerInterval = null;
let processingStartTime = 0;

function showProcessing(title, sub, steps, showTimer = false) {
  // ステップDOMを動的に構築
  dom.progressSteps.innerHTML = '';
  currentSteps = {};
  if (steps && steps.length > 0) {
    steps.forEach(s => {
      const div = document.createElement('div');
      div.className = 'step';
      div.id = `step-${s.id}`;
      div.innerHTML = `<span class="step-icon">⏳</span>${s.label}`;
      dom.progressSteps.appendChild(div);
      currentSteps[s.id] = div;
    });
  }
  dom.processingTitle.textContent = title || '処理中...';
  // 改行をサポート
  dom.processingSub.innerHTML = (sub || '').replace(/\n/g, '<br>');
  dom.processingOverlay.classList.remove('hidden');

  if (showTimer) {
    dom.processingTimer.classList.remove('hidden');
    dom.processingTimer.textContent = '00:00';
    processingStartTime = Date.now();
    processingTimerInterval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - processingStartTime) / 1000);
      if (elapsed >= OPENAI_IMAGE_TIMEOUT_SECONDS) {
        clearInterval(processingTimerInterval);
        processingTimerInterval = null;
        hideProcessing();
        showError('⏳ タイムアウトエラー', '生成処理が制限時間の10分を超過しました。しばらく時間をおいてから再度お試しください。');
        return;
      }
      const m = String(Math.floor(elapsed / 60)).padStart(2, '0');
      const s = String(elapsed % 60).padStart(2, '0');
      dom.processingTimer.textContent = `${m}:${s}`;
    }, 1000);
  } else {
    dom.processingTimer.classList.add('hidden');
  }
}

function hideProcessing() { 
  dom.processingOverlay.classList.add('hidden'); 
  applyPendingEngineUpdate();
  if (processingTimerInterval) {
    clearInterval(processingTimerInterval);
    processingTimerInterval = null;
  }
}

function setStepState(stepId, s) {
  const el = currentSteps[stepId];
  if (!el) return;
  el.classList.remove('active', 'done');
  if (s === 'active') { el.classList.add('active'); el.querySelector('.step-icon').textContent = '⏳'; }
  else if (s === 'done') { el.classList.add('done'); el.querySelector('.step-icon').textContent = '✅'; }
  else { el.querySelector('.step-icon').textContent = '⏳'; }
}

function showError(title, message, canRetry = Boolean(state.lastAction)) {
  dom.errorRetry.classList.toggle('hidden', !canRetry);
  $('#quality-diagnostics').classList.add('hidden');
  $('#quality-diagnostics').open = false;
  $('#quality-panorama').removeAttribute('src');
  $('#quality-seam').removeAttribute('src');
  dom.errorTitle.textContent = title;
  // 改行と箇条書きをHTMLに変換（安全にエスケープ後）
  const escaped = (message || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const html = escaped
    .replace(/\n/g, '<br>')
    .replace(/• /g, '<span style="margin-left:8px">• </span>');
  dom.errorMessage.innerHTML = html;
  dom.errorOverlay.classList.remove('hidden');
}
dom.errorRetry.addEventListener('click', () => {
  dom.errorOverlay.classList.add('hidden');
  if (!dom.errorRetry.classList.contains('hidden') && state.lastAction) state.lastAction();
});
dom.errorDismiss.addEventListener('click', () => { dom.errorOverlay.classList.add('hidden'); });
$('#quality-save').addEventListener('click', () => {
  const source = $('#quality-panorama').getAttribute('src');
  if (source) downloadPng(source, `PanoForge_unverified_${getTimestamp()}.png`);
});

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

  console.log('🌐 360° AI Panorama Generator initialized');


const mcpMount = document.createElement('div');
const mcpControlMount = document.createElement('div');
const mcpHeader = document.getElementById('panoforge-mcp-slot');
const mcpControlHeader = document.getElementById('panoforge-mcp-control-slot');
const mcpSetup = document.querySelector('#api-modal-overlay .modal-body');
const placeMcpToolbar = () => {
  const setupOpen = !$('#api-modal-overlay').classList.contains('hidden');
  if (setupOpen) {
    if (mcpMount.parentElement !== mcpSetup) mcpSetup.prepend(mcpMount, mcpControlMount);
  } else {
    if (mcpMount.parentElement !== mcpHeader) mcpHeader.append(mcpMount);
    if (mcpControlMount.parentElement !== mcpControlHeader) mcpControlHeader.append(mcpControlMount);
  }
};
placeMcpToolbar();
const apiModalObserver = new MutationObserver(placeMcpToolbar);
apiModalObserver.observe($('#api-modal-overlay'), { attributes: true, attributeFilter: ['class'] });
window.addEventListener('pagehide', () => apiModalObserver.disconnect(), { once: true });

connectFuruMcp({
  appId: 'panoforge',
  mount: mcpMount,
  controlMount: mcpControlMount,
  readiness: () => engine.isReady() && !apiKeyCheckPending,
  stop: () => aiOperations.stop(),
  async execute(operation, { action }) {
    if (operation !== 'create_image') throw mcpAppError('OUTPUT_INVALID');
    if (!engine.isReady()) throw mcpAppError('API_REQUIRED');
    if (apiKeyCheckPending) throw mcpAppError('APP_BUSY');
    if (aiOperations.state().active) throw mcpAppError('APP_BUSY');
    if (action === 'base') {
      if (!dom.scenePrompt.value.trim() || !dom.styleInput.value.trim()) throw mcpAppError('INPUT_REQUIRED');
      const imageData = await executeImageGeneration(true);
      if (!imageData) throw mcpAppError('OUTPUT_INVALID');
      return { kind: 'base', imageData };
    }
    if (!state.inputImageBase64) throw mcpAppError('INPUT_REQUIRED');
    const panorama = await executePanoramaExpansion(true).catch(error => {
      if (error.code === 'panorama_quality_rejected') throw mcpAppError('PANORAMA_QUALITY_REJECTED');
      throw error;
    });
    if (!panorama) throw mcpAppError('OUTPUT_INVALID');
    const { blob, width, height } = await buildPanoramaJpeg(panorama);
    if (width !== 2 * height) throw mcpAppError('OUTPUT_INVALID');
    const reader = new FileReader();
    const imageData = await new Promise((resolve, reject) => {
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(mcpAppError('OUTPUT_INVALID'));
      reader.readAsDataURL(blob);
    });
    return { kind: 'panorama', imageData };
  },
});
