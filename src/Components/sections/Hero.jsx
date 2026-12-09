import { useState, useEffect } from 'react';
import { Button, Badge, Progress, Select } from '../ui';

const LANGUAGES = [
  { code: 'auto', name: 'Auto Detect', flag: '🌐' },
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Spanish', flag: '🇪🇸' },
  { code: 'fr', name: 'French', flag: '🇫🇷' },
  { code: 'de', name: 'German', flag: '🇩🇪' },
  { code: 'ja', name: 'Japanese', flag: '🇯🇵' },
  { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
];

const STAGE_ORDER = [
  { key: 'uploading', label: 'Uploading video' },
  { key: 'extracting_audio', label: 'Extracting audio' },
  { key: 'transcribing', label: 'Transcribing speech' },
  { key: 'translating', label: 'Translating content' },
  { key: 'generating_audio', label: 'Generating translated audio' },
  { key: 'processing_video', label: 'Processing final video' }
];

export default function Hero() {
  const [heroSourceLang, setHeroSourceLang] = useState('en');
  const [heroTargetLang, setHeroTargetLang] = useState('es');
  const [heroPreviewMeta, setHeroPreviewMeta] = useState('EN → ES');
  const [heroPreviewStage, setHeroPreviewStage] = useState('Ready to translate');
  const [heroPreviewProgress, setHeroPreviewProgress] = useState(0);

  useEffect(() => {
    setHeroPreviewMeta(`${heroSourceLang.toUpperCase()} → ${heroTargetLang.toUpperCase()}`);
  }, [heroSourceLang, heroTargetLang]);

  return (
    <section className="bg-pure-white border-b border-border-subtle">
      <div className="max-w-300 mx-auto px-gutter-md lg:px-page-margin py-section-sm lg:py-section-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 flex flex-col items-start gap-gutter-md">
            <Badge variant="status" icon="translate" className="inline-flex">
              AI-Powered Video Translation
            </Badge>

            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary-navy text-balance">
              Your Videos. Every Language.
            </h1>

            <p className="font-headline text-headline-sm text-primary-text text-pretty">
              Break language barriers and make your videos accessible to the world.
            </p>

            <p className="font-body text-body-lg text-secondary-text max-w-prose text-pretty">
              Translate your videos into multiple languages with AI-powered speech translation, natural-sounding voices, and a simple workflow.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <Button variant="primary" size="lg" icon="auto_awesome" asChild>
                <a href="#workspace">Translate Your Video</a>
              </Button>

              <Button variant="secondary" size="lg" asChild>
                <a href="#how-it-works">See How It Works</a>
              </Button>
            </div>

            <p className="font-body text-body-sm text-secondary-text flex items-center gap-gutter-sm pt-gutter-xs">
              <span className="material-symbols-outlined text-success-green text-[16px]" aria-hidden="true">verified</span>
              <span>Simple workflow. Global reach. One platform.</span>
            </p>
          </div>

          {/* Right Column: Interactive Video Translation Workspace Preview */}
          <div className="lg:col-span-6">
            <div className="bg-pure-white border border-border-subtle rounded-lg shadow-[0_8px_30px_rgba(16,29,53,0.06)] overflow-hidden">
              {/* Preview Top Chrome */}
              <div className="px-gutter-md py-3 bg-background border-b border-border-subtle flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-border-subtle shrink-0"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-border-subtle shrink-0"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-border-subtle shrink-0"></span>
                  <span className="font-label text-label-sm text-primary-text truncate ml-1">product_launch_keynote.mp4</span>
                </div>
                <span className="font-label text-label-sm text-primary-blue-hover bg-primary-tint px-2.5 py-0.5 rounded-full shrink-0">Workspace Preview</span>
              </div>

              <div className="p-gutter-md flex flex-col gap-gutter-md">
                {/* Video Thumbnail Preview & Quick Upload Trigger */}
                <div className="relative rounded-md overflow-hidden border border-border-subtle bg-primary-navy">
                  <img
                    src="https://lh3.googleusercontent.com/aida/ALJJyrDupGBhB7MIGd9UWTG38RARlxQLLp2wG8em-aun7tXDflpuXVcT1ruiB6YRu-QEQPvxWe1XComDcjneLnmFB2L67n2vqt278tOxTnHOnmmrET4HCRWe6FrzTfpMwtEJbuf1PkidQesFEpu2dSvgGPvQ5e9Ms0b-pmd8FvVO7pdJgOgMYoQWIOzvjwyz2ErmRBYHjm9kUP1nptd3whmjHh9SHulixLNS28GDET2HNBQtWigcO1ffSuK2CfNF"
                    alt="Video preview frame of a product founder presenting"
                    className="w-full aspect-video object-cover"
                  />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-gutter-sm bg-pure-white border border-border-subtle rounded px-3 py-2">
                    <div className="flex items-center gap-gutter-sm min-w-0">
                      <span className="material-symbols-outlined text-primary-blue text-[18px] shrink-0" aria-hidden="true">play_circle</span>
                      <span className="font-label text-label-sm text-primary-navy tabular-nums truncate">01:42 · 1080p MP4</span>
                    </div>
                    <a href="#workspace" className="font-label text-label-sm text-primary-blue-hover hover:underline shrink-0">Upload your own</a>
                  </div>
                </div>

                {/* Preview Language Selectors */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-primary-navy">Original Language</span>
                    <Select
                      value={heroSourceLang}
                      options={LANGUAGES}
                      onChange={setHeroSourceLang}
                      searchable={false}
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-primary-navy">Target Language</span>
                    <Select
                      value={heroTargetLang}
                      options={LANGUAGES.filter(l => l.code !== 'auto')}
                      onChange={setHeroTargetLang}
                      searchable={false}
                    />
                  </div>
                </div>

                {/* Preview Progress & Status */}
                <div className="bg-background border border-border-subtle rounded p-3 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-sm text-primary-navy">{heroPreviewStage}</span>
                    <span id="heroPreviewMeta" className="font-label text-label-sm text-primary-text tabular-nums">{heroPreviewMeta}</span>
                  </div>
                  <Progress value={heroPreviewProgress} showLabel={false} size="sm" />
                </div>

                {/* Preview Actions */}
                <div className="grid grid-cols-2 gap-gutter-sm">
                  <Button variant="primary" size="md" icon="auto_awesome" asChild>
                    <a href="#workspace">Translate</a>
                  </Button>
                  <Button variant="secondary" size="md" icon="download" disabled>
                    Download
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}