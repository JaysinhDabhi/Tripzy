export const SUBSCRIPTION_PLANS = [
  {
    id: 'basic',
    name: 'Basic',
    price: 299,
    period: 'month',
    features: [
      'Up to 3 trip plans per month',
      'Basic hotel recommendations',
      'Budget breakdown',
      'Email support',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 599,
    period: 'month',
    popular: true,
    features: [
      'Unlimited trip plans',
      'Best-rated hotel selection',
      'Hotel booking (simulated)',
      'Priority support',
      'Copy & share summary',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 999,
    period: 'month',
    features: [
      'Everything in Pro',
      'Multiple travelers & destinations',
      'Travel mode suggestions',
      'Dedicated support',
    ],
  },
];
