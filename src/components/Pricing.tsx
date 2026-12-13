
import React from 'react';
import { CheckIcon } from './icons';

interface Plan {
  name: string;
  price: string;
  description: string;
  features: string[];
  isPopular?: boolean;
}

const pricingPlans: Plan[] = [
  {
    name: 'Starter',
    price: '$199',
    description: 'Perfect for small businesses and startups.',
    features: [
      'Custom Landing Page',
      'Responsive Design',
      'Basic SEO Optimization',
      'Contact Form',
      '30 Days Support',
    ],
  },
  {
    name: 'Business',
    price: '$399',
    description: 'Ideal for growing businesses needing more features.',
    features: [
      'Up to 5 Pages',
      'CMS Integration',
      'Advanced SEO',
      'Social Media Integration',
      'Priority Support',
    ],
    isPopular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Tailored solutions for large-scale applications.',
    features: [
      'Unlimited Pages',
      'E-commerce Functionality',
      'Dedicated Account Manager',
      'Advanced SEO',
      'Cloud Hosting Setup',
      '24/7 Premium Support',
    ],
  },
];

const PricingCard: React.FC<{ plan: Plan }> = ({ plan }) => (
  <div
    className={`relative bg-slate-800/80 backdrop-blur-sm p-8 rounded-lg shadow-lg flex flex-col transition-all duration-300 transform hover:-translate-y-2 ${
      plan.isPopular ? 'border-sky-500 border-2' : 'border-slate-700'
    }`}
  >
    {plan.isPopular && (
      <div className="absolute top-0 right-4 -translate-y-1/2 bg-sky-500 text-white text-xs font-bold px-3 py-1 rounded-full">
        Most Popular
      </div>
    )}
    <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
    <p className="mt-4 text-slate-400">{plan.description}</p>
    <div className="mt-6">
      <span className="text-4xl font-extrabold text-white">{plan.price}</span>
      {plan.name !== 'Enterprise' && <span className="text-slate-400">/project</span>}
    </div>
    <ul className="mt-8 space-y-4 text-slate-300">
      {plan.features.map((feature, index) => (
        <li key={index} className="flex items-center">
          <CheckIcon className="h-5 w-5 mr-3 text-sky-400" />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
    <div className="mt-auto pt-8">
      <a
        href="#contact"
        className={`w-full text-center font-bold py-3 px-8 rounded-full text-lg transition-transform duration-300 transform hover:scale-105 block ${
          plan.isPopular
            ? 'bg-[#04A6E7] text-white hover:bg-sky-500 shadow-lg shadow-sky-500/20'
            : 'bg-slate-700 text-white hover:bg-slate-600'
        }`}
      >
        {plan.name === 'Enterprise' ? 'Contact Us' : 'Get Started'}
      </a>
    </div>
  </div>
);

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">Flexible Pricing Plans</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-400">
            Choose the plan that's right for your business. No hidden fees.
          </p>
        </div>
        <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <PricingCard key={plan.name} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;