import { Button } from '../ui';

const languages = [
  { name: 'English', code: 'EN', flag: '🇺🇸' },
  { name: 'Hindi', code: 'HI', flag: '🇮🇳' },
  { name: 'Spanish', code: 'ES', flag: '🇪🇸' },
  { name: 'French', code: 'FR', flag: '🇫🇷' },
  { name: 'German', code: 'DE', flag: '🇩🇪' },
  { name: 'Japanese', code: 'JA', flag: '🇯🇵' },
  { name: 'Korean', code: 'KO', flag: '🇰🇷' },
  { name: 'Arabic', code: 'AR', flag: '🇸🇦' },
  { name: 'Portuguese', code: 'PT', flag: '🇧🇷' },
  { name: 'Auto Detect', code: '🌐', flag: '🌐', isAuto: true }
];

export default function Languages() {
  return (
    <section id="languages" className="bg-primary-navy text-pure-white py-section-sm lg:py-section-lg">
      <div className="max-w-300 mx-auto px-gutter-md lg:px-page-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-xl">
          <div className="max-w-xl flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-pure-white">
              Supported Languages
            </h2>
            <p className="font-body text-body-lg text-pure-white/80">
              Translate spoken content seamlessly across major global markets with automatic source language detection.
            </p>
          </div>
          <Button variant="primary" size="md" icon="arrow_forward" iconPosition="right" asChild>
            <a href="#workspace">Start Translating</a>
          </Button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-gutter-md">
          {languages.map((lang, index) => (
            <div
              key={index}
              className="border border-pure-white/15 rounded-md px-4 py-3.5 bg-pure-white/5 flex items-center justify-between"
            >
              <span className="font-label text-label-md">{lang.name}</span>
              {lang.isAuto ? (
                <span className="material-symbols-outlined text-[16px] text-success-green" aria-hidden="true">auto_awesome</span>
              ) : (
                <span className="font-label text-label-sm text-pure-white/75">{lang.code}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}