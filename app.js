if (window.pdfjsLib) {
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
}

const I18N = {
    en: {
        badgePrivate: "🔒 100% Client-Side", badgeFree: "Free Forever",
        heroTitle: 'All-in-One <span class="gradient-text">Browser Toolset</span>',
        heroSub: "Convert, compress for Discord/WhatsApp, merge PDFs, resize images & dev tools — zero uploads.",
        tabConvert: "🔄 Convert & Compress", tabPdf: "📑 PDF Merge & Split", tabResize: "🖼️ Image Resizer", tabDev: "🛠️ Dev & Daily Tools",
        dropTitle: "Drop your file here or click to browse", dropSub: "Video, audio, image, PDF, Word, PowerPoint, Excel, SRT/VTT",
        btnBrowse: "Choose File", targetLabel: "To:", btnConvert: "🔄 Convert",
        lblTargetSize: "Target Size (Discord/WA)", tsNone: "No Limit (Auto)",
        lblQuality: "Resolution", qOrig: "Original", lblStart: "Trim Start (sec)", lblEnd: "Trim End (sec)",
        lblGifFps: "FPS (Smoothness)", lblGifScale: "Width (Resolution)", lblGifColors: "Colors / Quality",
        gifNote: "💡 Tip: Lowering FPS, resolution, and colors reduces smoothness and sharpness, but significantly shrinks file size (MB).",
        btnGifPreview: "👁️ Generate Preview (First 3s)",
        doneMsg: "Conversion completed!", btnDownload: "⬇️ Download", btnShare: "🔗 Share", btnNew: "New File",
        pdfMergeTitle: "📑 Merge PDFs", pdfMergeDesc: "Select 2 or more PDF files to combine them into one PDF.", btnMergePdf: "Merge & Download PDF",
        pdfSplitTitle: "✂️ Split / Extract Pages", pdfSplitDesc: "Upload one PDF and type pages (e.g. 1-3 or 1,3,5).", btnSplitPdf: "Extract & Download PDF",
        resizeTitle: "🖼️ Image Resizer & Social Media Presets", resizeDesc: "Upload an image, click a preset (YouTube, Instagram, Avatar) or enter custom pixels.",
        compTitle: "🗜️ Image Compressor (Reduce File Size)", compDesc: "Keep original dimensions and shrink MB/KB size by adjusting quality. WEBP & JPG give the smallest size.",
        lblQualityPct: "Quality", btnCompressGo: "Compress & Download",
        lblWidth: "Width (px)", lblHeight: "Height (px)", lblFormat: "Output Format", btnResizeGo: "Resize & Download",
        devJsonTitle: "🧩 JSON, SQL, Base64 & URL Tool", devJsonDesc: "Format JSON/SQL, encode/decode Base64 or URLs, and copy in one click.",
        wcTitle: "📝 Word, Character & Case Converter", wcDesc: "Paste text to count words, characters, lines, and reading time instantly.",
        colorTitle: "🎨 Color Converter (HEX ↔ RGB ↔ HSL)",
        qrTitle: "📱 QR Code Generator", qrDesc: "Enter any URL or text to create an instant downloadable QR code.", btnMakeQr: "Generate QR Code",
        pwTitle: "🔐 Strong Password Generator", pwDesc: "Create a secure random password and copy it to your clipboard.", btnMakePw: "Generate & Copy",
        hdTitle: "⭐ Unlock 1080p Full HD", hdSub: "Thanks for supporting FastConvert! 1080p export will unlock after the short countdown.",
        btnCancel: "Cancel", btnWait: "Please wait...", btnUnlock: "Use 1080p",
        footerText: "© 2026 FastConvert — All rights reserved. | Unauthorized copying or reproduction is prohibited.",
        sizeWarn: "⚠️ Large file warning: Files over 300 MB may fill browser RAM and slow down conversion.",
        fontWarn: "⚠️ Font Warning: Default PDF font may not render Turkish/Polish/Cyrillic/Arabic/CJK characters correctly.",
        langBtn: "🌐 TR"
    },
    tr: {
        badgePrivate: "🔒 %100 Tarayıcı İçi", badgeFree: "Tamamen Ücretsiz",
        heroTitle: 'Hepsi Bir Arada <span class="gradient-text">Araç Merkezi</span>',
        heroSub: "Dönüştürme, Discord/WhatsApp sıkıştırma, PDF birleştirme/bölme, görsel boyutlandırma ve geliştirici araçları.",
        tabConvert: "🔄 Dönüştür & Sıkıştır", tabPdf: "📑 PDF Birleştir & Böl", tabResize: "🖼️ Görsel Boyutlandır", tabDev: "🛠️ Geliştirici Araçları",
        dropTitle: "Dosyanı buraya sürükle veya tıkla", dropSub: "Video, ses, resim, PDF, Word, PowerPoint, Excel, SRT/VTT",
        btnBrowse: "Dosya Seç", targetLabel: "Hedef:", btnConvert: "🔄 Dönüştür",
        lblTargetSize: "Hedef Boyut (Discord/WA)", tsNone: "Limitsiz (Otomatik)",
        lblQuality: "Çözünürlük", qOrig: "Orijinal", lblStart: "Başlangıç (sn)", lblEnd: "Bitiş (sn)",
        lblGifFps: "FPS (Akıcılık)", lblGifScale: "Genişlik (Çözünürlük)", lblGifColors: "Renk / Kalite",
        gifNote: "💡 İpucu: GIF'e dönüştürürken FPS ve kalite (çözünürlük/renk) değerlerini düşürürseniz görüntü akıcılığı ve netliği azalır, ancak dosya boyutu (MB) önemli ölçüde küçülür.",
        btnGifPreview: "👁️ Önizleme Oluştur (İlk 3 sn)",
        doneMsg: "Dönüştürme tamamlandı!", btnDownload: "⬇️ İndir", btnShare: "🔗 Paylaş", btnNew: "Yeni Dosya",
        pdfMergeTitle: "📑 PDF Birleştir", pdfMergeDesc: "2 veya daha fazla PDF dosyasını seçip tek PDF yap.", btnMergePdf: "Birleştir ve İndir",
        pdfSplitTitle: "✂️ PDF Böl / Sayfa Ayır", pdfSplitDesc: "Bir PDF seç ve istediğin sayfaları yaz (örn: 1-3 veya 1,3,5).", btnSplitPdf: "Ayır ve İndir",
        resizeTitle: "🖼️ Görsel Boyutlandırıcı & Hazır Şablonlar", resizeDesc: "Resmi seç, YouTube/Instagram/Avatar şablonuna tıkla veya özel piksel gir.",
        compTitle: "🗜️ Görsel Sıkıştırıcı (Boyut Küçült)", compDesc: "Çözünürlüğü bozmadan kaliteyi düşürerek MB/KB küçült. WEBP en küçük boyutu verir.",
        lblQualityPct: "Kalite", btnCompressGo: "Sıkıştır ve İndir",
        lblWidth: "Genişlik (px)", lblHeight: "Yükseklik (px)", lblFormat: "Çıktı Formatı", btnResizeGo: "Boyutlandır ve İndir",
        devJsonTitle: "🧩 JSON, SQL, Base64 & URL Aracı", devJsonDesc: "JSON/SQL düzenle, Base64 veya URL kodla/çöz ve tek tıkla kopyala.",
        wcTitle: "📝 Kelime, Karakter & Harf Çevirici", wcDesc: "Metni yapıştır; kelime, karakter, satır ve okuma süresini anında gör.",
        colorTitle: "🎨 Renk Seçici (HEX ↔ RGB ↔ HSL)",
        qrTitle: "📱 QR Kod Oluşturucu", qrDesc: "Link veya metin girerek indirilebilir QR kod üret.", btnMakeQr: "QR Kod Üret",
        pwTitle: "🔐 Güçlü Şifre Üretici", pwDesc: "Rastgele güçlü şifre oluşturup otomatik panoya kopyala.", btnMakePw: "Üret ve Kopyala",
        hdTitle: "⭐ 1080p Full HD Kilidini Aç", hdSub: "FastConvert'ü desteklediğin için teşekkürler! Geri sayım bitince 1080p açılacak.",
        btnCancel: "İptal", btnWait: "Lütfen bekleyin...", btnUnlock: "1080p Kullan",
        footerText: "© 2026 FastConvert — Tüm hakları saklıdır. İzinsiz kopyalanamaz veya çoğaltılamaz.",
        sizeWarn: "⚠️ Büyük Dosya Uyarısı: 300 MB üzeri dosyalar tarayıcı RAM'ini doldurabilir.",
        fontWarn: "⚠️ Font Uyarısı: Varsayılan PDF fontu Türkçe/Kiril/Arapça/Asya karakterlerini bozuk gösterebilir.",
        langBtn: "🌐 EN"
    }
};

const VIDEO_EXTS = ["mp4", "webm", "mkv", "avi", "mov", "flv", "wmv", "m4v", "mpeg", "ogv", "3gp"];
const AUDIO_EXTS = ["mp3", "wav", "flac", "aac", "aiff", "m4a", "wma", "ogg", "opus"];
const IMAGE_EXTS = ["png", "jpg", "jpeg", "webp", "gif", "bmp", "ico", "tiff"];

let currentLang = "en";
let currentFile = null;
let currentVideoDuration = 0;
let allowedCategories = {};
let selectedTarget = document.body.dataset.defaultTarget || "mp4";
let activeCategory = "Video";
let ffmpeg = null;
let unlocked1080p = false;
let hdTimer = null;
let pdfFontBase64 = null;
let activeObjectUrls = [];

function trackObjectUrl(url) {
    activeObjectUrls.push(url);
    return url;
}

function revokeTrackedUrls() {
    while (activeObjectUrls.length) {
        const u = activeObjectUrls.pop();
        try { URL.revokeObjectURL(u); } catch (_) {}
    }
}

async function copyToClipboardSafe(text) {
    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            return true;
        }
    } catch (_) {}
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (_) {}
    document.body.removeChild(ta);
    return ok;
}

function switchMainTab(tabId, btn) {
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.m-tab').forEach(b => b.classList.remove('active'));
    const panel = document.getElementById(tabId);
    if (panel) panel.classList.add('active');
    if (btn) btn.classList.add('active');
}

function openToolSection(tabId, tabIndex, focusId) {
    const tabs = document.querySelectorAll('.m-tab');
    if (tabs[tabIndex]) {
        switchMainTab(tabId, tabs[tabIndex]);
    }
    const target = document.getElementById(focusId);
    if (target) {
        setTimeout(() => {
            target.scrollIntoView({ behavior: 'smooth', block: 'center' });
            if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
                target.focus();
            }
        }, 50);
    }
    return false;
}

function toggleLang() { currentLang = currentLang === "en" ? "tr" : "en"; applyLang(); }
function applyLang() {
    const t = I18N[currentLang];
    document.querySelectorAll('[data-i18n]').forEach(el => { const k = el.getAttribute('data-i18n'); if (t[k]) el.innerText = t[k]; });
    document.querySelectorAll('[data-i18n-html]').forEach(el => { const k = el.getAttribute('data-i18n-html'); if (t[k] && !document.body.dataset.defaultTarget) el.innerHTML = t[k]; });
    const lt = document.getElementById('langToggle');
    if (lt) lt.innerText = t.langBtn;
    updateWarnings();
}

async function shareSite() {
    const url = window.location.origin + window.location.pathname;
    if (navigator.share) {
        try { await navigator.share({ title: "FastConvert", url }); return; } catch (_) {}
    }
    const ok = await copyToClipboardSafe(url);
    alert(ok ? (currentLang === "tr" ? "Link kopyalandı!" : "Link copied!") : url);
}

// --- SEKME 1: DÖNÜŞTÜRÜCÜ ---
const fileInput = document.getElementById('fileInput');
const dropZone = document.getElementById('dropZone');
const popover = document.getElementById('formatPopover');

if (dropZone) {
    dropZone.addEventListener('dragover', e => { e.preventDefault(); dropZone.classList.add('dragover'); });
    dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
    dropZone.addEventListener('drop', e => { e.preventDefault(); dropZone.classList.remove('dragover'); if (e.dataTransfer.files.length) handleFile(e.dataTransfer.files[0]); });
}
if (fileInput) fileInput.addEventListener('change', e => { if (e.target.files.length) handleFile(e.target.files[0]); });
document.addEventListener('click', e => { const pw = document.getElementById('pickerWrapper'); if (popover && pw && !pw.contains(e.target)) popover.classList.remove('open'); });

function getVideoDuration(file) {
    return new Promise(res => {
        const v = document.createElement('video');
        const url = URL.createObjectURL(file);
        v.preload = 'metadata';
        v.onloadedmetadata = () => { const d = v.duration || 0; URL.revokeObjectURL(url); res(d); };
        v.onerror = () => { URL.revokeObjectURL(url); res(0); };
        v.src = url;
    });
}

function getAllowedTargets(ext, mime) {
    if (VIDEO_EXTS.includes(ext) || mime.startsWith("video/")) return { "Video": [...VIDEO_EXTS, "gif"].filter(f => f !== ext), "Extract Audio": [...AUDIO_EXTS] };
    if (AUDIO_EXTS.includes(ext) || mime.startsWith("audio/")) return { "Audio": AUDIO_EXTS.filter(f => f !== ext) };
    if (IMAGE_EXTS.includes(ext) || mime.startsWith("image/")) return { "Image": ["png", "jpg", "webp", "gif"].filter(f => f !== ext), "Document": ["pdf"] };
    if (ext === "pdf") return { "Document": ["txt", "json"], "Image": ["png", "jpg"] };
    if (ext === "docx") return { "Document": ["pdf", "txt", "html", "md"] };
    if (ext === "pptx") return { "Document": ["pdf", "txt", "json"] };
    if (["xlsx", "xls", "csv"].includes(ext)) return { "Document": ["json", "csv", "html", "txt"].filter(f => f !== ext) };
    if (ext === "srt") return { "Subtitle": ["vtt", "txt", "pdf"] };
    if (ext === "vtt") return { "Subtitle": ["srt", "txt", "pdf"] };
    return { "Document": ["txt", "json", "pdf"].filter(f => f !== ext) };
}

function updateToolPanels() {
    const vt = document.getElementById('videoTools');
    const gt = document.getElementById('gifTools');
    if (vt) vt.style.display = VIDEO_EXTS.includes(selectedTarget) ? 'grid' : 'none';
    if (gt) gt.style.display = (selectedTarget === 'gif') ? 'block' : 'none';
}

async function handleFile(file) {
    revokeTrackedUrls();
    currentFile = file;
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    currentVideoDuration = (VIDEO_EXTS.includes(ext) || (file.type || "").startsWith("video/")) ? await getVideoDuration(file) : 0;

    document.getElementById('srcExtBadge').innerText = ext.toUpperCase().slice(0, 5);
    document.getElementById('fileName').innerText = file.name;
    document.getElementById('fileSize').innerText = (file.size / (1024 * 1024)).toFixed(2) + " MB";
    document.getElementById('fileRow').style.display = 'flex';
    document.getElementById('resultArea').style.display = 'none';
    document.getElementById('progressArea').style.display = 'none';
    const gpw = document.getElementById('gifPreviewWrap');
    if (gpw) gpw.style.display = 'none';

    allowedCategories = getAllowedTargets(ext, file.type || "");
    activeCategory = Object.keys(allowedCategories)[0];
    const pageDefault = document.body.dataset.defaultTarget;
    const allAllowed = Object.values(allowedCategories).flat();
    selectedTarget = (pageDefault && allAllowed.includes(pageDefault)) ? pageDefault : allowedCategories[activeCategory][0];

    document.getElementById('selectedFormatLabel').innerText = selectedTarget.toUpperCase();
    updateToolPanels();
    updateWarnings(); renderCategories(); renderFormatGrid();
}

function updateWarnings() {
    const sb = document.getElementById('sizeWarnBox'), fb = document.getElementById('fontWarnBox'), t = I18N[currentLang];
    if (sb) { sb.style.display = (currentFile && currentFile.size > 300 * 1024 * 1024) ? 'block' : 'none'; sb.innerText = t.sizeWarn; }
    if (fb) fb.style.display = 'none';
}

function onQualityChange() { if (document.getElementById('videoQuality').value === "1080" && !unlocked1080p) open1080pModal(); }
function open1080pModal() {
    const modal = document.getElementById('hdModal'), c = document.getElementById('hdCountdown'), b = document.getElementById('hdUnlockBtn'), t = I18N[currentLang];
    modal.style.display = 'grid'; b.disabled = true; b.innerText = t.btnWait;
    let left = 5; c.innerText = left; clearInterval(hdTimer);
    hdTimer = setInterval(() => { left--; c.innerText = left; if (left <= 0) { clearInterval(hdTimer); b.disabled = false; b.innerText = t.btnUnlock; } }, 1000);
}
function cancel1080p() { clearInterval(hdTimer); document.getElementById('hdModal').style.display = 'none'; document.getElementById('videoQuality').value = "720"; }
function confirm1080p() { unlocked1080p = true; document.getElementById('hdModal').style.display = 'none'; document.getElementById('videoQuality').value = "1080"; }

function toggleFormatMenu(e) { e.stopPropagation(); if (!popover) return; popover.classList.toggle('open'); if (popover.classList.contains('open')) { document.getElementById('formatSearch').value = ''; renderCategories(); renderFormatGrid(); } }
function renderCategories() {
    const c = document.getElementById('popoverCats'); if (!c) return; c.innerHTML = '';
    Object.keys(allowedCategories).forEach(cat => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'cat-btn' + (cat === activeCategory ? ' active' : ''); b.innerText = cat;
        b.onclick = () => { activeCategory = cat; renderCategories(); renderFormatGrid(); }; c.appendChild(b);
    });
}
function renderFormatGrid(q = "") {
    const g = document.getElementById('popoverGrid'); if (!g) return; g.innerHTML = '';
    const items = q ? [...new Set(Object.values(allowedCategories).flat().filter(f => f.includes(q)))] : (allowedCategories[activeCategory] || []);
    items.forEach(ext => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'fmt-btn' + (ext === selectedTarget ? ' selected' : ''); b.innerText = ext.toUpperCase();
        b.onclick = () => {
            selectedTarget = ext;
            document.getElementById('selectedFormatLabel').innerText = ext.toUpperCase();
            popover.classList.remove('open');
            updateToolPanels();
            updateWarnings();
        };
        g.appendChild(b);
    });
}
function filterFormats() { renderFormatGrid(document.getElementById('formatSearch').value.trim().toLowerCase()); }
function setProgress(pct, text) {
    const c = Math.max(0, Math.min(100, Math.round(pct)));
    document.getElementById('progressArea').style.display = 'block';
    document.getElementById('progressFill').style.width = c + '%';
    document.getElementById('statusText').innerText = text;
    document.getElementById('statusPct').innerText = c + '%';
}

function buildFFmpegArgs(inName, outName, targetExt) {
    const args = [];
    const tStart = parseFloat(document.getElementById('trimStart')?.value) || 0;
    const tEnd = parseFloat(document.getElementById('trimEnd')?.value) || 0;
    const quality = document.getElementById('videoQuality')?.value || "orig";
    const targetMB = document.getElementById('targetSizeMB')?.value || "none";

    if (tStart > 0) args.push('-ss', String(tStart));
    args.push('-i', inName);
    if (tEnd > 0) args.push('-to', String(tEnd));

    if (VIDEO_EXTS.includes(targetExt)) {
        if (quality !== "orig") args.push('-vf', `scale=-2:${quality}`);
        if (targetMB !== "none" && currentVideoDuration > 0) {
            const effDur = (tEnd > tStart ? tEnd - tStart : (currentVideoDuration - tStart)) || currentVideoDuration;
            const totalKbps = Math.floor((parseFloat(targetMB) * 8192) / effDur);
            const audioKbps = 96;
            const videoKbps = Math.max(150, totalKbps - audioKbps);
            args.push('-b:v', `${videoKbps}k`, '-maxrate', `${videoKbps}k`, '-bufsize', `${videoKbps * 2}k`, '-b:a', `${audioKbps}k`);
        }
        if (targetExt === "webm") args.push('-c:v', 'libvpx', '-c:a', 'libvorbis');
        else if (["mp4", "m4v", "mov"].includes(targetExt)) args.push('-c:v', 'libx264', '-preset', 'ultrafast', '-c:a', 'aac');
        else if (targetExt === "wmv") args.push('-c:v', 'wmv2', '-c:a', 'wmav2');
        else if (targetExt === "flv") args.push('-c:v', 'flv1', '-c:a', 'mp3');
    } else if (targetExt === "gif") {
        const fps = document.getElementById('gifFps')?.value || "15";
        const scale = document.getElementById('gifScale')?.value || "480";
        const colors = document.getElementById('gifColors')?.value || "128";
        args.push('-vf', `fps=${fps},scale=${scale}:-1:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=${colors}[p];[s1][p]paletteuse=dither=bayer`);
    } else if (targetExt === "wma") {
        args.push('-c:a', 'wmav2');
    }
    args.push(outName);
    return args;
}

async function previewGifNow() {
    if (!currentFile) return;
    const btn = document.getElementById('gifPreviewBtn');
    const wrap = document.getElementById('gifPreviewWrap');
    const img = document.getElementById('gifPreviewImg');
    const info = document.getElementById('gifPreviewInfo');
    const srcExt = (currentFile.name.split('.').pop() || 'mp4').toLowerCase();

    btn.disabled = true;
    info.innerText = currentLang === "tr" ? "Önizleme hazırlanıyor..." : "Generating preview...";
    wrap.style.display = 'block';

    try {
        if (typeof SharedArrayBuffer === "undefined") throw new Error("Missing COOP/COEP headers.");
        const { createFFmpeg, fetchFile } = FFmpeg;
        if (!ffmpeg) {
            ffmpeg = createFFmpeg({ log: false });
            await ffmpeg.load();
        }
        const fps = document.getElementById('gifFps')?.value || "15";
        const scale = document.getElementById('gifScale')?.value || "480";
        const colors = document.getElementById('gifColors')?.value || "128";
        const inF = "prev_in." + srcExt, outF = "prev_out.gif";

        ffmpeg.FS('writeFile', inF, await fetchFile(currentFile));
        await ffmpeg.run(
            '-i', inF, '-t', '3',
            '-vf', `fps=${fps},scale=${scale}:-1:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=${colors}[p];[s1][p]paletteuse=dither=bayer`,
            outF
        );
        const data = ffmpeg.FS('readFile', outF);
        ffmpeg.FS('unlink', inF);
        ffmpeg.FS('unlink', outF);

        const blob = new Blob([data.buffer], { type: 'image/gif' });
        img.src = trackObjectUrl(URL.createObjectURL(blob));
        const kb = (blob.size / 1024).toFixed(0);
        info.innerText = currentLang === "tr"
            ? `✓ İlk 3 sn önizleme: ${kb} KB (${fps} FPS, ${scale}px, ${colors} renk)`
            : `✓ First 3s preview: ${kb} KB (${fps} FPS, ${scale}px, ${colors} colors)`;
    } catch (err) {
        info.innerText = "Error: " + err.message;
    } finally {
        btn.disabled = false;
    }
}

async function startConversion() {
    if (!currentFile) return;
    const targetExt = selectedTarget, srcExt = (currentFile.name.split('.').pop() || '').toLowerCase();
    const outName = currentFile.name.replace(/\.[^/.]+$/, "") + "." + targetExt;
    document.getElementById('convertBtn').disabled = true;
    document.getElementById('resultArea').style.display = 'none';
    setProgress(10, currentLang === "tr" ? "Başlatılıyor..." : "Starting...");

    try {
        if (srcExt === "pdf" && ["txt", "json", "png", "jpg"].includes(targetExt)) { finishConversion(await convertFromPDF(currentFile, targetExt), outName); return; }
        if (srcExt === "docx") { finishConversion(await convertFromDocx(currentFile, targetExt), outName); return; }
        if (srcExt === "pptx") { finishConversion(await convertFromPptx(currentFile, targetExt), outName); return; }
        if (["xlsx", "xls", "csv"].includes(srcExt)) { finishConversion(await convertFromExcel(currentFile, targetExt), outName); return; }
        if ((IMAGE_EXTS.includes(srcExt) || (currentFile.type || "").startsWith("image/")) && targetExt === "pdf") { finishConversion(await imageToPDF(currentFile), outName); return; }
        if (["png", "jpg", "webp", "bmp"].includes(targetExt) && (IMAGE_EXTS.includes(srcExt) || (currentFile.type || "").startsWith("image/"))) { finishConversion(await convertImageCanvas(currentFile, targetExt), outName); return; }
        if (["txt", "md", "json", "csv", "srt", "vtt"].includes(srcExt) && targetExt === "pdf") { finishConversion(await textToPDF(await currentFile.text()), outName); return; }
        if (["srt", "vtt", "txt", "json"].includes(targetExt) && ["srt", "vtt", "txt", "json", "md", "csv"].includes(srcExt)) {
            const text = await currentFile.text(); let res = text;
            if (targetExt === "vtt" && srcExt === "srt") res = "WEBVTT\n\n" + text.replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, "$1.$2");
            else if (targetExt === "srt" && srcExt === "vtt") res = text.replace(/^WEBVTT\s*/i, "").replace(/(\d{2}:\d{2}:\d{2})\.(\d{3})/g, "$1,$2");
            else if (targetExt === "json") res = JSON.stringify({ filename: currentFile.name, content: text }, null, 2);
            finishConversion(new Blob([res], { type: "text/plain;charset=utf-8" }), outName); return;
        }
        if (typeof SharedArrayBuffer === "undefined") throw new Error("Missing COOP/COEP headers (_headers / vercel.json).");
        const { createFFmpeg, fetchFile } = FFmpeg;
        if (!ffmpeg) {
            setProgress(25, "Loading FFmpeg...");
            ffmpeg = createFFmpeg({ log: false, progress: ({ ratio }) => { if (ratio >= 0 && ratio <= 1) setProgress(30 + ratio * 65, `${targetExt.toUpperCase()}...`); } });
            await ffmpeg.load();
        }
        const inF = "input." + srcExt, outF = "output." + targetExt;
        ffmpeg.FS('writeFile', inF, await fetchFile(currentFile));
        await ffmpeg.run(...buildFFmpegArgs(inF, outF, targetExt));
        const data = ffmpeg.FS('readFile', outF);
        ffmpeg.FS('unlink', inF); ffmpeg.FS('unlink', outF);
        finishConversion(new Blob([data.buffer]), outName);
    } catch (err) { setProgress(0, "Error: " + err.message); document.getElementById('convertBtn').disabled = false; }
}

async function convertFromPDF(file, targetExt) {
    const pdf = await pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise;
    if (targetExt === "png" || targetExt === "jpg") {
        const page = await pdf.getPage(1), vp = page.getViewport({ scale: 2.0 });
        const c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height;
        await page.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
        return new Promise(res => c.toBlob(b => res(b), targetExt === "jpg" ? "image/jpeg" : "image/png", 0.92));
    }
    let full = "";
    for (let i = 1; i <= pdf.numPages; i++) full += `--- Page ${i} ---\n${(await (await pdf.getPage(i)).getTextContent()).items.map(it => it.str).join(" ")}\n\n`;
    return new Blob([targetExt === "json" ? JSON.stringify({ pages: pdf.numPages, text: full }, null, 2) : full], { type: "text/plain;charset=utf-8" });
}
async function convertFromDocx(file, targetExt) {
    const buf = await file.arrayBuffer();
    if (targetExt === "html") return new Blob([(await mammoth.convertToHtml({ arrayBuffer: buf })).value], { type: "text/html;charset=utf-8" });
    const txt = (await mammoth.extractRawText({ arrayBuffer: buf })).value;
    return targetExt === "pdf" ? await textToPDF(txt) : new Blob([txt], { type: "text/plain;charset=utf-8" });
}
async function convertFromPptx(file, targetExt) {
    const zip = await JSZip.loadAsync(await file.arrayBuffer());
    const files = Object.keys(zip.files).filter(n => /^ppt\/slides\/slide\d+\.xml$/.test(n)).sort();
    const slides = [];
    for (const s of files) slides.push(`--- ${s.replace("ppt/slides/", "")} ---\n${[...(await zip.files[s].async("text")).matchAll(/<a:t>(.*?)<\/a:t>/g)].map(m => m[1]).join(" ")}`);
    const combined = slides.join("\n\n");
    return targetExt === "pdf" ? await textToPDF(combined) : new Blob([targetExt === "json" ? JSON.stringify({ slides }, null, 2) : combined], { type: "text/plain;charset=utf-8" });
}
async function convertFromExcel(file, targetExt) {
    const wb = XLSX.read(await file.arrayBuffer(), { type: "array" }), sh = wb.Sheets[wb.SheetNames[0]];
    if (targetExt === "json") return new Blob([JSON.stringify(XLSX.utils.sheet_to_json(sh), null, 2)], { type: "application/json" });
    if (targetExt === "html") return new Blob([XLSX.utils.sheet_to_html(sh)], { type: "text/html;charset=utf-8" });
    return new Blob([XLSX.utils.sheet_to_csv(sh)], { type: "text/csv;charset=utf-8" });
}

async function loadUtf8Font(doc) {
    try {
        if (!pdfFontBase64) {
            const fontUrl = "https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.2.7/fonts/Roboto/Roboto-Regular.ttf";
            const res = await fetch(fontUrl);
            if (!res.ok) throw new Error("Font download failed");
            const bytes = new Uint8Array(await res.arrayBuffer());
            let binary = "";
            const chunk = 0x8000;
            for (let i = 0; i < bytes.length; i += chunk) {
                binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
            }
            pdfFontBase64 = btoa(binary);
        }
        doc.addFileToVFS("Roboto-Regular.ttf", pdfFontBase64);
        doc.addFont("Roboto-Regular.ttf", "Roboto", "normal");
        doc.setFont("Roboto", "normal");
    } catch (e) {
        console.warn("UTF-8 font yüklenemedi, varsayılan font kullanılacak:", e);
    }
}

async function textToPDF(text) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: "p", unit: "mm", format: "a4" });
    await loadUtf8Font(doc);
    doc.setFontSize(11);

    const lines = doc.splitTextToSize(text, 180);
    let y = 20;
    const pageHeight = doc.internal.pageSize.getHeight();

    for (let i = 0; i < lines.length; i++) {
        if (y > pageHeight - 15) {
            doc.addPage();
            y = 20;
        }
        doc.text(lines[i], 15, y);
        y += 6;
    }
    return doc.output("blob");
}

function imageToPDF(file) {
    return new Promise(resolve => {
        const r = new FileReader(); r.onload = e => {
            const img = new Image(); img.onload = () => {
                const { jsPDF } = window.jspdf, doc = new jsPDF(img.width > img.height ? "l" : "p", "mm", "a4");
                const pw = doc.internal.pageSize.getWidth(), ph = doc.internal.pageSize.getHeight(), ra = Math.min(pw / img.width, ph / img.height);
                doc.addImage(e.target.result, "PNG", (pw - img.width * ra) / 2, (ph - img.height * ra) / 2, img.width * ra, img.height * ra);
                resolve(doc.output("blob"));
            }; img.src = e.target.result;
        }; r.readAsDataURL(file);
    });
}
function convertImageCanvas(file, targetExt) {
    return new Promise(resolve => {
        const r = new FileReader(); r.onload = e => {
            const img = new Image(); img.onload = () => {
                const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; c.getContext('2d').drawImage(img, 0, 0);
                const mime = targetExt === "jpg" ? "image/jpeg" : (targetExt === "bmp" ? "image/png" : `image/${targetExt}`);
                c.toBlob(b => resolve(b), mime, 0.9);
            }; img.src = e.target.result;
        }; r.readAsDataURL(file);
    });
}
function downloadBlob(blob, name) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
}
function finishConversion(blob, filename) {
    const mb = (blob.size / (1024 * 1024)).toFixed(2);
    setProgress(100, `Done (${mb} MB)`);
    document.getElementById('doneText').innerText = `${I18N[currentLang].doneMsg} (${mb} MB)`;
    const link = document.getElementById('downloadLink');
    link.href = trackObjectUrl(URL.createObjectURL(blob));
    link.download = filename;
    document.getElementById('resultArea').style.display = 'flex';
    document.getElementById('convertBtn').disabled = false;
}
function resetTool() {
    revokeTrackedUrls();
    currentFile = null;
    if (fileInput) fileInput.value = '';
    if (popover) popover.classList.remove('open');
    ['fileRow', 'videoTools', 'gifTools', 'gifPreviewWrap', 'progressArea', 'resultArea', 'sizeWarnBox', 'fontWarnBox'].forEach(id => { const el = document.getElementById(id); if (el) el.style.display = 'none'; });
}

// --- SEKME 2: PDF BİRLEŞTİR & BÖL ---
async function mergePDFs() {
    const files = document.getElementById('mergePdfInput').files, st = document.getElementById('mergeStatus');
    if (files.length < 2) { st.innerText = currentLang === "tr" ? "En az 2 PDF seç!" : "Select at least 2 PDF files!"; return; }
    st.innerText = "Merging...";
    const merged = await PDFLib.PDFDocument.create();
    for (const f of files) {
        const doc = await PDFLib.PDFDocument.load(await f.arrayBuffer());
        const pages = await merged.copyPages(doc, doc.getPageIndices());
        pages.forEach(p => merged.addPage(p));
    }
    downloadBlob(new Blob([await merged.save()], { type: 'application/pdf' }), 'merged.pdf');
    st.innerText = `✓ Merged ${files.length} PDFs!`;
}
async function splitPDF() {
    const file = document.getElementById('splitPdfInput').files[0], rangeStr = document.getElementById('splitRange').value.trim(), st = document.getElementById('splitStatus');
    if (!file || !rangeStr) { st.innerText = currentLang === "tr" ? "PDF ve sayfa aralığı gir!" : "Upload PDF and enter pages!"; return; }
    const src = await PDFLib.PDFDocument.load(await file.arrayBuffer());
    const out = await PDFLib.PDFDocument.create();
    const indices = new Set();
    rangeStr.split(',').forEach(part => {
        if (part.includes('-')) {
            const [a, b] = part.split('-').map(n => parseInt(n.trim(), 10));
            if (!isNaN(a) && !isNaN(b)) {
                const start = Math.min(a, b), end = Math.max(a, b);
                for (let i = start; i <= end; i++) if (i >= 1 && i <= src.getPageCount()) indices.add(i - 1);
            }
        } else {
            const n = parseInt(part.trim(), 10);
            if (!isNaN(n) && n >= 1 && n <= src.getPageCount()) indices.add(n - 1);
        }
    });
    if (!indices.size) { st.innerText = "Invalid page range!"; return; }
    (await out.copyPages(src, [...indices])).forEach(p => out.addPage(p));
    downloadBlob(new Blob([await out.save()], { type: 'application/pdf' }), 'extracted.pdf');
    st.innerText = `✓ Extracted ${indices.size} page(s)!`;
}

// --- SEKME 3: GÖRSEL BOYUTLANDIRICI & SIKIŞTIRICI ---
function applyPreset(w, h) { document.getElementById('resizeW').value = w; document.getElementById('resizeH').value = h; }
function resizeImageNow() {
    const file = document.getElementById('resizeInput').files[0], st = document.getElementById('resizeStatus');
    if (!file) { st.innerText = currentLang === "tr" ? "Önce bir resim seç!" : "Select an image first!"; return; }
    const w = parseInt(document.getElementById('resizeW').value, 10) || 800, h = parseInt(document.getElementById('resizeH').value, 10) || 600, mime = document.getElementById('resizeFmt').value;
    const r = new FileReader(); r.onload = e => {
        const img = new Image(); img.onload = () => {
            const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(img, 0, 0, w, h);
            c.toBlob(b => { downloadBlob(b, `resized_${w}x${h}.${mime.split('/')[1]}`); st.innerText = `✓ Saved ${w}×${h} (${(b.size / 1024).toFixed(1)} KB)`; }, mime, 0.92);
        }; img.src = e.target.result;
    }; r.readAsDataURL(file);
}
function compressImageNow() {
    const file = document.getElementById('compressInput').files[0], st = document.getElementById('compressStatus');
    if (!file) { st.innerText = currentLang === "tr" ? "Önce bir resim seç!" : "Select an image first!"; return; }
    const q = (parseInt(document.getElementById('compQuality').value, 10) || 70) / 100;
    const mime = document.getElementById('compFmt').value;
    const origKB = file.size / 1024;
    const r = new FileReader(); r.onload = e => {
        const img = new Image(); img.onload = () => {
            const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; c.getContext('2d').drawImage(img, 0, 0);
            c.toBlob(b => {
                const newKB = b.size / 1024;
                const saved = origKB > 0 ? Math.max(0, Math.round((1 - newKB / origKB) * 100)) : 0;
                const ext = mime === 'image/jpeg' ? 'jpg' : 'webp';
                downloadBlob(b, `compressed_${file.name.replace(/\.[^/.]+$/, '')}.${ext}`);
                st.innerText = `✓ ${origKB.toFixed(0)} KB → ${newKB.toFixed(0)} KB (-%${saved})`;
            }, mime, q);
        }; img.src = e.target.result;
    }; r.readAsDataURL(file);
}

// --- SEKME 4: GELİŞTİRİCİ & GÜNLÜK ARAÇLAR ---
function formatJSON() { const el = document.getElementById('devCodeInput'), st = document.getElementById('devCodeStatus'); try { el.value = JSON.stringify(JSON.parse(el.value), null, 2); st.innerText = "✓ Valid JSON formatted!"; } catch (e) { st.innerText = "Error: " + e.message; } }
function minifyJSON() { const el = document.getElementById('devCodeInput'), st = document.getElementById('devCodeStatus'); try { el.value = JSON.stringify(JSON.parse(el.value)); st.innerText = "✓ JSON minified!"; } catch (e) { st.innerText = "Error: " + e.message; } }
function formatSQL() {
    const el = document.getElementById('devCodeInput');
    let sql = el.value.replace(/\s+/g, ' ').trim();
    ["SELECT", "FROM", "WHERE", "INNER JOIN", "LEFT JOIN", "ORDER BY", "GROUP BY", "HAVING", "INSERT INTO", "VALUES", "UPDATE", "SET", "DELETE FROM"].forEach(k => { sql = sql.replace(new RegExp(`\\b${k}\\b`, 'gi'), `\n${k}`); });
    el.value = sql.trim(); document.getElementById('devCodeStatus').innerText = "✓ SQL formatted!";
}
function base64Encode() {
    const el = document.getElementById('devCodeInput'), st = document.getElementById('devCodeStatus');
    try {
        const bytes = new TextEncoder().encode(el.value);
        let bin = "";
        for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
        el.value = btoa(bin);
        st.innerText = "✓ Base64 encoded!";
    } catch (e) { st.innerText = "Error: " + e.message; }
}
function base64Decode() {
    const el = document.getElementById('devCodeInput'), st = document.getElementById('devCodeStatus');
    try {
        const bin = atob(el.value.trim());
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        el.value = new TextDecoder().decode(bytes);
        st.innerText = "✓ Base64 decoded!";
    } catch (e) { st.innerText = "Invalid Base64!"; }
}
function urlEncode() {
    const el = document.getElementById('devCodeInput'), st = document.getElementById('devCodeStatus');
    el.value = encodeURIComponent(el.value); st.innerText = "✓ URL encoded!";
}
function urlDecode() {
    const el = document.getElementById('devCodeInput'), st = document.getElementById('devCodeStatus');
    try { el.value = decodeURIComponent(el.value); st.innerText = "✓ URL decoded!"; } catch (e) { st.innerText = "Invalid URL string!"; }
}
async function copyDevCode() {
    const ok = await copyToClipboardSafe(document.getElementById('devCodeInput').value);
    document.getElementById('devCodeStatus').innerText = ok ? "✓ Copied to clipboard!" : "Copy failed!";
}

// Kelime Sayacı & Büyük/Küçük Harf
function updateWordCount() {
    const txt = document.getElementById('wcInput').value;
    const words = txt.trim() ? txt.trim().split(/\s+/).length : 0;
    const chars = txt.length;
    const lines = txt ? txt.split(/\r\n|\r|\n/).length : 0;
    const readMin = Math.ceil(words / 200);
    document.getElementById('wcStats').innerText = currentLang === "tr"
        ? `Kelime: ${words} | Karakter: ${chars} | Satır: ${lines} | Okuma: ~${readMin} dk`
        : `Words: ${words} | Chars: ${chars} | Lines: ${lines} | Read: ~${readMin} min`;
}
function transformCase(mode) {
    const el = document.getElementById('wcInput');
    if (mode === 'upper') el.value = el.value.toLocaleUpperCase(currentLang === 'tr' ? 'tr-TR' : 'en-US');
    else if (mode === 'lower') el.value = el.value.toLocaleLowerCase(currentLang === 'tr' ? 'tr-TR' : 'en-US');
    else if (mode === 'title') el.value = el.value.replace(/\S+/g, w => w.charAt(0).toLocaleUpperCase(currentLang === 'tr' ? 'tr-TR' : 'en-US') + w.slice(1).toLocaleLowerCase(currentLang === 'tr' ? 'tr-TR' : 'en-US'));
    updateWordCount();
}
async function copyWcText() { await copyToClipboardSafe(document.getElementById('wcInput').value); }

// Renk Seçici (HEX ↔ RGB ↔ HSL)
function updateColorFromPicker(hex) {
    document.getElementById('colorHex').value = hex;
    hexToRgbHsl(hex);
}
function updateColorFromHex(hex) {
    hex = hex.trim();
    if (/^#?[0-9a-fA-F]{6}$/.test(hex)) {
        if (!hex.startsWith('#')) hex = '#' + hex;
        document.getElementById('colorPicker').value = hex;
        hexToRgbHsl(hex);
    }
}
function hexToRgbHsl(hex) {
    const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    document.getElementById('colorRgb').value = `rgb(${r}, ${g}, ${b})`;
    const rn = r / 255, gn = g / 255, bn = b / 255;
    const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
    let h = 0, s = 0, l = (max + min) / 2;
    if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
        else if (max === gn) h = (bn - rn) / d + 2;
        else h = (rn - gn) / d + 4;
        h /= 6;
    }
    document.getElementById('colorHsl').value = `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
}

// QR & Şifre
function makeQR() {
    const txt = document.getElementById('qrText').value.trim();
    const wrap = document.getElementById('qrCanvasWrap');
    const dlBtn = document.getElementById('qrDownloadBtn');
    const st = document.getElementById('qrStatus');
    wrap.innerHTML = '';
    if (dlBtn) dlBtn.style.display = 'none';
    if (st) st.innerText = '';
    if (!txt) { if (st) st.innerText = currentLang === "tr" ? "Önce bir link veya metin gir!" : "Please enter a URL or text first!"; return; }
    if (typeof QRCode === "undefined") { if (st) st.innerText = "Error: QR library failed to load."; return; }
    new QRCode(wrap, { text: txt, width: 180, height: 180, colorDark: "#000000", colorLight: "#ffffff", correctLevel: QRCode.CorrectLevel.H });
    if (dlBtn) dlBtn.style.display = 'block';
    if (st) st.innerText = currentLang === "tr" ? "✓ QR Kod hazır!" : "✓ QR Code ready!";
}
function downloadQR() {
    const wrap = document.getElementById('qrCanvasWrap'), canvas = wrap.querySelector('canvas'), img = wrap.querySelector('img');
    const a = document.createElement('a'); a.download = 'qrcode.png';
    if (canvas) { a.href = canvas.toDataURL('image/png'); a.click(); }
    else if (img && img.src) { a.href = img.src; a.click(); }
}
async function makePassword() {
    const len = parseInt(document.getElementById('pwLen').value, 10) || 16;
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*_-+";
    const arr = new Uint32Array(len);
    crypto.getRandomValues(arr);
    let pw = "";
    for (let i = 0; i < len; i++) pw += chars[arr[i] % chars.length];
    const ok = await copyToClipboardSafe(pw);
    document.getElementById('pwOut').innerText = ok ? `${pw} (Copied!)` : pw;
}

applyLang();