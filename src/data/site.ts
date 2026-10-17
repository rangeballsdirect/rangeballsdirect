export const site = {
  name: 'RangeBallsDirect',
  /** Rendered as two-tone: `RangeBalls` in white, `Direct` in the accent. */
  nameParts: ['RangeBalls', 'Direct'] as const,
  tagline: 'Highest quality range balls. Customised for you. Easy to buy.',
  description:
    'Highest quality, customisable range balls sourced from the best factories. Fast, simple ordering, 0% interest and delivery across Europe.',
  email: 'carl@rangeballsdirect.com',
  /** Prefills the subject line of the enquiry mailto. */
  enquirySubject: 'Range ball enquiry',
};

/**
 * Footer credit. Anchor text is branded with a light descriptor. Do not add
 * rel="nofollow" — the link is an editorial credit, not paid placement.
 */
export const credit = {
  prefix: 'Web design by',
  name: 'Lucent Digital Studio',
  url: 'https://www.lucentdigital.co.uk/',
  title: 'Lucent Digital Studio — web design, Leeds',
};

export const nav = [
  { label: 'Your options', href: '#range' },
  { label: 'Quality control', href: '#quality' },
  { label: 'Buying', href: '#delivery' },
] as const;

export const hero = {
  headline: ['Highest quality.', 'Zero fuss.'] as const,
  body: 'Range balls from the best factories, customised for your range. Easy to order. Delivered direct.',
  benefits: ['Fast, simple ordering', '0% interest', 'No unnecessary payment terms'],
  stats: [
    { figure: 'Highest quality', note: 'DuPont-developed SURLYN™ covers for durability. More hits. Longer life. Certified test certificates available.', accent: true },
    { figure: 'Your ball. Your brand.', note: 'Customisable range balls that put your name on every shot.', accent: false },
    { figure: 'Easy to buy', note: 'Ball spec ordering, shipping and delivery.', accent: false },
  ],
};

export const countries = [
  'United Kingdom', 'Ireland', 'Germany', 'France',
  'Spain', 'Netherlands', 'Sweden', 'Denmark',
];

export const buying = {
  heading: 'Your balls. Your way. No fuss.',
  strapline: 'Fast, simple ordering. 0% interest. No unnecessary payment terms.',
  options: [
    {
      title: 'Get your order moving',
      note: 'Choose your ball, add your branding and tell us how many you need. We make ordering quick and straightforward.',
    },
    {
      title: 'Simple buying. 0% interest.',
      note: 'No unnecessary payment terms or complicated ordering. Clear pricing, a named contact and delivery handled from factory to range.',
    },
  ],
};
