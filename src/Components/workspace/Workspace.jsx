import { useState, useRef, useEffect, useCallback } from 'react';
import { Button, Badge, Progress, Select } from '../ui';

const LANGUAGES = [
  { code: 'auto', name: 'Auto Detect', flag: '🌐' },
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
  { code: 'es', name: 'Spanish', flag: '🇪🇸' },
  { code: 'fr', name: 'French', flag: '🇫🇷' },
  { code: 'de', name: 'German', flag: '🇩🇪' },
  { code: 'ja', name: 'Japanese', flag: '🇯🇵' },
  { code: 'ko', name: 'Korean', flag: '🇰🇷' },
  { code: 'ar', name: 'Arabic', flag: '🇸🇦' },
  { code: 'pt', name: 'Portuguese', flag: '🇧🇷' }
];

const STAGE_ORDER = [
  { key: 'uploading', label: 'Uploading video' },
  { key: 'extracting_audio', label: 'Extracting audio' },
  { key: 'transcribing', label: 'Transcribing speech' },
  { key: 'translating', label: 'Translating content' },
  { key: 'generating_audio', label: 'Generating translated audio' },
  { key: 'processing_video', label: 'Processing final video' }
];

const ALLOWED_EXTENSIONS = ['mp4', 'mov', 'webm'];
const ALLOWED_MIME = ['video/mp4', 'video/quicktime', 'video/webm'];

export default function Workspace() {
  const [maxFileSizeBytes, setMaxFileSizeBytes] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [objectUrl, setObjectUrl] = useState(null);
  const [sourceLang, setSourceLang] = useState('auto');
  const [targetLang, setTargetLang] = useState('es');
  const [activeJobId, setActiveJobId] = useState(null);
  const [pollTimer, setPollTimer] = useState(null);
  const [translatedDownloadUrl, setTranslatedDownloadUrl] = useState(null);
  const [translatedFileName, setTranslatedFileName] = useState(null);
  const [error, setError] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [processingStage, setProcessingStage] = useState('uploading');
  const [processingProgress, setProcessingProgress] = useState(0);
  const [processingEta, setProcessingEta] = useState(null);

  const videoFileInputRef = useRef(null);
  const uploadedVideoPlayerRef = useRef(null);
  const processingThumbVideoRef = useRef(null);
  const translatedVideoPlayerRef = useRef(null);

  const getLangByCode = useCallback((code) => {
    return LANGUAGES.find((l) => l.code === code) || LANGUAGES[0];
  }, []);

  const formatBytes = useCallback((bytes) => {
    if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
    const units = ['B', 'KB', 'MB', 'GB'];
    const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
    return (bytes / Math.pow(1024, i)).toFixed(i === 0 ? 0 : 1) + ' ' + units[i];
  }, []);

  const loadBackendConfig = useCallback(async () => {
    try {
      const res = await fetch('/api/config', { method: 'GET' });
      if (!res.ok) throw new Error('Config endpoint unavailable');
      const data = await res.json();
      if (data && Number.isFinite(data.maxFileSizeBytes) && data.maxFileSizeBytes > 0) {
        setMaxFileSizeBytes(data.maxFileSizeBytes);
        return;
      }
    } catch (err) {
      // Backend not connected in static preview
    }
    setMaxFileSizeBytes(500 * 1024 * 1024);
  }, []);

  useEffect(() => {
    loadBackendConfig();
  }, [loadBackendConfig]);

  const validateVideoFile = useCallback((file) => {
    if (!file) return 'No file selected.';
    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    const validExt = ALLOWED_EXTENSIONS.includes(ext);
    const validMime = !file.type || ALLOWED_MIME.includes(file.type);
    if (!validExt || !validMime) {
      return 'Unsupported file format. Please upload an MP4, MOV, or WEBM video.';
    }
    if (maxFileSizeBytes && file.size > maxFileSizeBytes) {
      return `File exceeds the maximum allowed size of ${formatBytes(maxFileSizeBytes)}.`;
    }
    return null;
  }, [maxFileSizeBytes, formatBytes]);

  const handleSelectedFile = useCallback((file) => {
    setError(null);
    const err = validateVideoFile(file);
    if (err) {
      setError(err);
      return;
    }
    if (objectUrl) {
      URL.revokeObjectURL(objectUrl);
    }
    setSelectedFile(file);
    const newObjectUrl = URL.createObjectURL(file);
    setObjectUrl(newObjectUrl);
  }, [objectUrl, validateVideoFile]);

  const resetWorkspace = useCallback(() => {
    if (pollTimer) {
      clearInterval(pollTimer);
      setPollTimer(null);
    }
    if (objectUrl) {
      URL.revokeObjectURL(objectUrl);
      setObjectUrl(null);
    }
    setSelectedFile(null);
    setActiveJobId(null);
    setTranslatedDownloadUrl(null);
    setTranslatedFileName(null);
    if (videoFileInputRef.current) {
      videoFileInputRef.current.value = '';
    }
    if (uploadedVideoPlayerRef.current) {
      uploadedVideoPlayerRef.current.removeAttribute('src');
    }
    if (translatedVideoPlayerRef.current) {
      translatedVideoPlayerRef.current.removeAttribute('src');
    }
    setUploadProgress(0);
    setProcessingStage('uploading');
    setProcessingProgress(0);
    setProcessingEta(null);
    setError(null);
  }, [pollTimer, objectUrl]);

  const handleFileInputChange = useCallback((e) => {
    const file = e.target.files && e.target.files[0];
    if (file) handleSelectedFile(file);
  }, [handleSelectedFile]);

  const handleDragEnter = useCallback((e) => {
    e.preventDefault();
    e.currentTarget.classList.add('border-primary-blue', 'bg-primary-tint/30');
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('border-primary-blue', 'bg-primary-tint/30');
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('border-primary-blue', 'bg-primary-tint/30');
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) handleSelectedFile(file);
  }, [handleSelectedFile]);

  const updateStageUI = useCallback((stageKey, progressPct, estimatedSeconds) => {
    const activeIdx = STAGE_ORDER.findIndex((s) => s.key === stageKey);
    const stageObj = STAGE_ORDER[activeIdx] || STAGE_ORDER[0];
    setProcessingStage(stageKey);
    const pct = Math.max(0, Math.min(100, Math.round(progressPct || 0)));
    setProcessingProgress(pct);
    if (Number.isFinite(estimatedSeconds) && estimatedSeconds > 0) {
      setProcessingEta(Math.ceil(estimatedSeconds));
    } else {
      setProcessingEta(null);
    }
  }, []);

  const startTranslation = useCallback(async () => {
    setError(null);
    if (!selectedFile) {
      setError('Please upload a video before starting translation.');
      return;
    }
    if (sourceLang !== 'auto' && sourceLang === targetLang) {
      setError('Original and target languages must be different.');
      return;
    }

    const formData = new FormData();
    formData.append('video', selectedFile);
    formData.append('sourceLanguage', sourceLang);
    formData.append('targetLanguage', targetLang);

    updateStageUI('uploading', 0, null);
    setUploadProgress(0);

    const xhr = new XMLHttpRequest();
    xhr.open('POST', '/api/translate', true);

    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) {
        const pct = (e.loaded / e.total) * 100;
        setUploadProgress(pct);
        updateStageUI('uploading', pct * 0.2, null);
      }
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const res = JSON.parse(xhr.responseText);
          if (res.downloadUrl) {
            showCompletedState(res.downloadUrl, res.fileName);
            return;
          }
          if (res.jobId) {
            setActiveJobId(res.jobId);
            pollJobStatus(res.jobId);
            return;
          }
          throw new Error('Invalid response from translation server.');
        } catch (err) {
          setError('Translation server returned an unexpected response.');
        }
      } else {
        setError(`Translation API error (HTTP ${xhr.status}). Ensure the backend /api/translate endpoint is running.`);
      }
    };

    xhr.onerror = () => {
      setError('Unable to reach the backend translation API (/api/translate). Connect a backend service to process videos.');
    };

    xhr.send(formData);
  }, [selectedFile, sourceLang, targetLang, updateStageUI]);

  const pollJobStatus = useCallback((jobId) => {
    if (pollTimer) clearInterval(pollTimer);
    const timer = setInterval(async () => {
      try {
        const res = await fetch(`/api/translate/${encodeURIComponent(jobId)}/status`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (data.status === 'completed' && data.downloadUrl) {
          clearInterval(timer);
          setPollTimer(null);
          showCompletedState(data.downloadUrl, data.fileName);
        } else if (data.status === 'failed') {
          clearInterval(timer);
          setPollTimer(null);
          setError(data.error || 'Video translation failed on the server.');
        } else {
          updateStageUI(data.stage || 'translating', data.progress || 0, data.estimatedSeconds);
        }
      } catch (err) {
        clearInterval(timer);
        setPollTimer(null);
        setError('Lost connection while checking translation status.');
      }
    }, 2000);
    setPollTimer(timer);
  }, [pollTimer, updateStageUI]);

  const showCompletedState = useCallback((downloadUrl, fileName) => {
    setTranslatedDownloadUrl(downloadUrl);
    setTranslatedFileName(fileName || `translated_${targetLang}.mp4`);
    if (translatedVideoPlayerRef.current) {
      translatedVideoPlayerRef.current.src = downloadUrl;
    }
  }, [targetLang]);

  const handleDownload = useCallback(async () => {
    if (!translatedDownloadUrl) {
      setError('No translated video file is available to download.');
      return;
    }
    try {
      const response = await fetch(translatedDownloadUrl);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = translatedFileName || 'translated-video.mp4';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError('Failed to download the translated video from the server.');
    }
  }, [translatedDownloadUrl, translatedFileName]);

  const handleCancel = useCallback(() => {
    if (pollTimer) {
      clearInterval(pollTimer);
      setPollTimer(null);
    }
  }, [pollTimer]);

  const handleSwapLanguages = useCallback(() => {
    if (sourceLang === 'auto') return;
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
  }, [sourceLang, targetLang]);

  const renderLanguageOptions = (options, selectedValue, onChange, includeAuto = true) => {
    const filtered = options.filter(opt => includeAuto || opt.code !== 'auto');
    return filtered.map((lang) => (
      <option key={lang.code} value={lang.code} selected={lang.code === selectedValue}>
        {lang.flag} {lang.name}
      </option>
    ));
  };

  return (
    <section id="workspace" className="py-section-sm lg:py-section-lg border-b border-border-subtle">
      <div className="max-w-240 mx-auto px-gutter-md lg:px-page-margin">
        <div className="text-center max-w-2xl mx-auto mb-gutter-xl flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary-navy">
            Start with your video
          </h2>
          <p className="font-body text-body-lg text-primary-text">
            Upload your video and let AI handle the translation.
          </p>
        </div>

        {/* Main Workspace Card */}
        <div className="bg-pure-white border border-border-subtle rounded-lg shadow-[0_8px_30px_rgba(16,29,53,0.06)] p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg">
          {/* Error Alert Banner */}
          {error && (
            <div role="alert" className="rounded bg-error-tint border border-error-red/30 px-gutter-md py-3 flex items-start justify-between gap-gutter-sm">
              <div className="flex items-start gap-gutter-sm">
                <span className="material-symbols-outlined text-error-red text-[20px] mt-0.5" aria-hidden="true">error</span>
                <p className="font-body text-body-sm text-primary-navy">{error}</p>
              </div>
              <button type="button" onClick={() => setError(null)} aria-label="Dismiss error" className="text-primary-text hover:text-primary-navy">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">close</span>
              </button>
            </div>
          )}

          {/* Hidden File Input */}
          <input
            ref={videoFileInputRef}
            id="videoFileInput"
            type="file"
            accept=".mp4,.mov,.webm,video/mp4,video/quicktime,video/webm"
            className="hidden"
            onChange={handleFileInputChange}
          />

          {/* Upload Dropzone - shown when no file selected and not processing/completed */}
          {!selectedFile && !activeJobId && !translatedDownloadUrl && (
            <div
              id="uploadDropzone"
              tabindex="0"
              role="button"
              aria-label="Drag and drop your video here or click to upload"
              className="border-2 border-dashed border-border-subtle hover:border-primary-blue rounded-md bg-background px-gutter-lg py-12 flex flex-col items-center justify-center text-center gap-gutter-md transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-blue"
              onClick={() => videoFileInputRef.current?.click()}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  videoFileInputRef.current?.click();
                }
              }}
              onDragEnter={handleDragEnter}
              onDragOver={handleDragEnter}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <div className="w-14 h-14 rounded-full bg-primary-tint text-primary-blue-hover flex items-center justify-center">
                <span className="material-symbols-outlined text-[28px]" aria-hidden="true">cloud_upload</span>
              </div>

              <div className="flex flex-col gap-1">
                <p className="font-headline text-headline-sm text-primary-navy">
                  Drag and drop your video here
                </p>
                <p className="font-body text-body-md text-primary-text">
                  Or browse files from your device
                </p>
              </div>

              <Button variant="primary" size="lg" icon="upload_file" onClick={(e) => { e.stopPropagation(); videoFileInputRef.current?.click(); }}>
                Upload Video
              </Button>

              <div className="flex flex-wrap items-center justify-center gap-x-gutter-md gap-y-1 text-body-sm text-primary-text pt-1">
                <span>Supported formats: <strong className="font-semibold text-primary-navy">MP4, MOV, WEBM</strong></span>
                <span aria-hidden="true">·</span>
                <span>Max file size: <strong className="font-semibold text-primary-navy tabular-nums">{maxFileSizeBytes ? formatBytes(maxFileSizeBytes) : 'Checking backend config…'}</strong></span>
              </div>
            </div>
          )}

          {/* Uploaded Video Preview Panel - shown when file selected */}
          {selectedFile && !activeJobId && !translatedDownloadUrl && (
            <div id="uploadedPreviewPanel" className="flex flex-col gap-gutter-lg">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pb-gutter-md border-b border-border-subtle">
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <div className="w-10 h-10 rounded bg-primary-tint text-primary-blue-hover flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">movie</span>
                  </div>
                  <div className="min-w-0">
                    <p className="font-label text-label-lg text-primary-navy truncate">{selectedFile.name}</p>
                    <p className="font-body text-body-sm text-secondary-text tabular-nums">
                      {formatBytes(selectedFile.size)} · {(selectedFile.type || 'video').replace('video/', '').toUpperCase()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-gutter-sm shrink-0">
                  <Button variant="outline" size="md" icon="swap_horiz" onClick={() => videoFileInputRef.current?.click()}>
                    Replace
                  </Button>
                  <Button variant="danger" size="md" icon="delete" onClick={resetWorkspace}>
                    Remove
                  </Button>
                </div>
              </div>

              {/* Real HTML5 Video Player */}
              <div className="rounded-md overflow-hidden border border-border-subtle bg-primary-navy">
                <video
                  ref={uploadedVideoPlayerRef}
                  controls
                  className="w-full max-h-[380px] bg-primary-navy"
                  src={objectUrl}
                />
              </div>

              {/* Upload Progress Bar (Shown during upload) */}
              {uploadProgress > 0 && uploadProgress < 100 && (
                <div id="uploadProgressWrapper" className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-label-sm">
                    <span className="text-primary-navy font-semibold">Uploading video to translation server…</span>
                    <span className="text-primary-text tabular-nums">{Math.round(uploadProgress)}%</span>
                  </div>
                  <Progress value={uploadProgress} size="md" />
                </div>
              )}

              {/* Language Selection */}
              <div id="languageSelectionPanel" className="pt-gutter-md border-t border-border-subtle flex flex-col gap-gutter-md">
                <div>
                  <h3 className="font-headline text-headline-md text-primary-navy">Choose your languages</h3>
                  <p className="font-body text-body-sm text-secondary-text">Select the spoken language in your video and the language you want to translate it into.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-gutter-md items-end">
                  {/* Original Language Searchable Dropdown */}
                  <Select
                    label="Original Language"
                    value={sourceLang}
                    options={LANGUAGES}
                    onChange={setSourceLang}
                    searchable={true}
                    placeholder="Select language..."
                  />

                  {/* Swap Language Button */}
                  <div className="flex justify-center">
                    <Button
                      variant="outline"
                      size="md"
                      icon="swap_horiz"
                      onClick={handleSwapLanguages}
                      disabled={sourceLang === 'auto'}
                      aria-label="Swap original and target languages"
                      className="w-10 h-10"
                    />
                  </div>

                  {/* Target Language Searchable Dropdown */}
                  <Select
                    label="Target Language"
                    value={targetLang}
                    options={LANGUAGES.filter(l => l.code !== 'auto')}
                    onChange={setTargetLang}
                    searchable={true}
                    placeholder="Select language..."
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-2">
                  <p className="font-body text-body-sm text-secondary-text">
                    Voice timbre and speech pacing are preserved automatically.
                  </p>
                  <Button variant="primary" size="lg" icon="translate" onClick={startTranslation} disabled={!selectedFile}>
                    Translate Video
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Translation Processing Interface */}
          {activeJobId && (
            <div id="processingPanel" className="flex flex-col gap-gutter-lg">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pb-gutter-md border-b border-border-subtle">
                <div className="flex items-center gap-gutter-md">
                  <div className="w-16 h-10 rounded overflow-hidden bg-primary-navy border border-border-subtle shrink-0">
                    <video
                      ref={processingThumbVideoRef}
                      muted
                      className="w-full h-full object-cover"
                      src={objectUrl}
                    />
                  </div>
                  <div>
                    <h3 className="font-headline text-headline-sm text-primary-navy">Translating your video</h3>
                    <p className="font-body text-body-sm text-secondary-text">
                      {getLangByCode(sourceLang).name} → {getLangByCode(targetLang).name}
                    </p>
                  </div>
                </div>
                {processingEta && (
                  <div className="text-right">
                    <span className="font-label text-label-sm text-secondary-text">Estimated remaining</span>
                    <p className="font-label text-label-md text-primary-navy tabular-nums">{processingEta}s</p>
                  </div>
                )}
              </div>

              {/* Overall Progress */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-md text-primary-blue-hover">
                    {STAGE_ORDER.find(s => s.key === processingStage)?.label || 'Processing…'}
                  </span>
                  <span className="font-label text-label-md text-primary-navy tabular-nums">{processingProgress}%</span>
                </div>
                <Progress value={processingProgress} size="md" />
              </div>

              {/* Processing Stages */}
              <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-sm">
                {STAGE_ORDER.map((stage, idx) => {
                  const activeIdx = STAGE_ORDER.findIndex(s => s.key === processingStage);
                  const isComplete = idx < activeIdx;
                  const isCurrent = idx === activeIdx;
                  return (
                    <li
                      key={stage.key}
                      data-stage={stage.key}
                      className={`stage-item flex items-center gap-2.5 p-3 rounded border ${
                        isComplete
                          ? 'border-success-green/30 bg-success-tint/40'
                          : isCurrent
                          ? 'border-primary-blue bg-primary-tint/50'
                          : 'border-border-subtle bg-background'
                      }`}
                    >
                      <span className="stage-icon material-symbols-outlined text-[18px] ${
                        isComplete
                          ? 'text-success-green'
                          : isCurrent
                          ? 'text-primary-blue-hover animate-spin'
                          : 'text-primary-text'
                      }" aria-hidden="true">
                        {isComplete ? 'check_circle' : isCurrent ? 'sync' : 'radio_button_unchecked'}
                      </span>
                      <span className="font-label text-label-sm text-primary-navy">{stage.label}</span>
                    </li>
                  );
                })}
              </ol>

              <div className="flex justify-end">
                <Button variant="ghost" size="md" onClick={handleCancel}>
                  Cancel and return
                </Button>
              </div>
            </div>
          )}

          {/* Translation Completed Section */}
          {translatedDownloadUrl && (
            <div id="completedPanel" className="flex flex-col gap-gutter-lg">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <Badge variant="success" icon="check_circle">
                    Completed
                  </Badge>
                  <h3 className="font-headline text-headline-md text-primary-navy">Your translated video is ready!</h3>
                </div>
                <p className="font-label text-label-md text-secondary-text">
                  {getLangByCode(sourceLang).name} → {getLangByCode(targetLang).name}
                </p>
              </div>

              {/* Translated Video Preview */}
              <div className="rounded-md overflow-hidden border border-border-subtle bg-primary-navy">
                <video
                  ref={translatedVideoPlayerRef}
                  controls
                  className="w-full max-h-[420px] bg-primary-navy"
                  src={translatedDownloadUrl}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm border-t border-border-subtle">
                <Button variant="outline" size="lg" icon="refresh" onClick={resetWorkspace}>
                  Translate Another Video
                </Button>

                <Button variant="success" size="xl" icon="download" onClick={handleDownload}>
                  Download Video
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}