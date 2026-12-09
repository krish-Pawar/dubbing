import { Card } from '../ui';

const steps = [
  {
    number: 'Step 01',
    icon: 'upload_file',
    title: 'Upload Your Video',
    description: 'Upload your video in a few clicks. We support common video formats.'
  },
  {
    number: 'Step 02',
    icon: 'translate',
    title: 'Select Your Language',
    description: 'Choose your target language and let AI process your content.'
  },
  {
    number: 'Step 03',
    icon: 'download_done',
    title: 'Download & Share',
    description: 'Preview your translated video, download it, and share it with the world.'
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-background py-section-sm lg:py-section-lg border-b border-border-subtle">
      <div className="max-w-300 mx-auto px-gutter-md lg:px-page-margin">
        <div className="max-w-2xl mb-gutter-xl flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary-navy">
            How It Works
          </h2>
          <p className="font-body text-body-lg text-primary-text">
            From raw recording to localized video in three straightforward steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {steps.map((step, index) => (
            <Card key={index} variant="outlined" padding="lg" className="flex flex-col gap-gutter-md h-full">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded bg-background border border-border-subtle text-primary-blue flex items-center justify-center">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">{step.icon}</span>
                </div>
                <span className="font-label text-label-sm text-secondary-text tabular-nums">{step.number}</span>
              </div>
              <h3 className="font-headline text-headline-sm text-primary-navy">{step.title}</h3>
              <p className="font-body text-body-md text-secondary-text">{step.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}