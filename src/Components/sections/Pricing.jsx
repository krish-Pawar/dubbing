import { Card, Button } from '../ui';

const plans = [
  {
    name: 'Starter',
    description: 'For creators testing video localization.',
    price: '$0',
    period: '/ month',
    features: [
      '10 translated minutes / month',
      '9 target languages',
      '720p MP4 export'
    ],
    cta: 'Get Started',
    variant: 'outline',
    popular: false
  },
  {
    name: 'Pro',
    description: 'For marketing and product teams.',
    price: '$39',
    period: '/ month',
    features: [
      '120 translated minutes / month',
      'Priority GPU queue',
      '4K MP4, MOV & WEBM export'
    ],
    cta: 'Start Pro Trial',
    variant: 'primary',
    popular: true
  },
  {
    name: 'Enterprise',
    description: 'For high-volume media organizations.',
    price: 'Custom',
    period: '',
    features: [
      'Unlimited team seats',
      'Dedicated REST API & webhooks',
      'Custom glossaries & SLA'
    ],
    cta: 'Contact Sales',
    variant: 'outline',
    popular: false
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-background py-section-sm lg:py-section-lg border-b border-border-subtle">
      <div className="max-w-300 mx-auto px-gutter-md lg:px-page-margin">
        <div className="text-center max-w-xl mx-auto mb-gutter-xl flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary-navy">
            Transparent Pricing
          </h2>
          <p className="font-body text-body-lg text-primary-text">
            Start free with your first video, then scale as your library grows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {plans.map((plan, index) => (
            <Card
              key={index}
              variant={plan.popular ? 'featured' : 'outlined'}
              padding="lg"
              className="flex flex-col justify-between gap-gutter-lg"
            >
              <div className="flex flex-col gap-gutter-md">
                {plan.popular && (
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-headline text-headline-sm text-primary-navy">{plan.name}</h3>
                      <p className="font-body text-body-sm text-secondary-text">{plan.description}</p>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-primary-tint text-primary-blue-hover font-label text-label-sm">
                      Popular
                    </span>
                  </div>
                )}
                {!plan.popular && (
                  <div>
                    <h3 className="font-headline text-headline-sm text-primary-navy">{plan.name}</h3>
                    <p className="font-body text-body-sm text-secondary-text">{plan.description}</p>
                  </div>
                )}
                <p className="font-headline text-headline-lg text-primary-navy tabular-nums">
                  {plan.price} <span className="font-body text-body-sm text-secondary-text font-normal">{plan.period}</span>
                </p>
                <ul className="flex flex-col gap-2 text-body-sm text-primary-text">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-success-green text-[18px]" aria-hidden="true">check</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <Button variant={plan.variant} size="md" className="w-full" asChild>
                <a href="#workspace">{plan.cta}</a>
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}