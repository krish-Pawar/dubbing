import { Card } from '../ui';

const features = [
  {
    icon: 'record_voice_over',
    title: 'Natural Voice Synthesis',
    description: 'Preserves speaker tone, cadence, and emphasis across target languages without robotic artifacts.'
  },
  {
    icon: 'graphic_eq',
    title: 'Clean Audio Separation',
    description: 'Isolates spoken dialogue from background music and ambient sound before re-mixing the final track.'
  },
  {
    icon: 'closed_caption',
    title: 'Context-Aware Translation',
    description: 'Translates full sentences in context rather than word-by-word so technical terms stay accurate.'
  },
  {
    icon: 'verified_user',
    title: 'Enterprise Privacy',
    description: 'Encrypted uploads and automatic media cleanup after processing—your footage is never used for training.'
  }
];

export default function Features() {
  return (
    <section id="features" className="bg-pure-white py-section-sm lg:py-section-lg border-b border-border-subtle">
      <div className="max-w-300 mx-auto px-gutter-md lg:px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary-navy">
              Built for production teams
            </h2>
            <p className="font-body text-body-md text-secondary-text">
              Every detail of the translation pipeline is tuned for natural pacing, accurate terminology, and clean audio mixing.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
            {features.map((feature, index) => (
              <Card key={index} variant="outlined" padding="lg" className="flex flex-col gap-2">
                <span className="material-symbols-outlined text-primary-blue text-[24px]" aria-hidden="true">{feature.icon}</span>
                <h3 className="font-headline text-headline-sm text-primary-navy">{feature.title}</h3>
                <p className="font-body text-body-md text-secondary-text">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}