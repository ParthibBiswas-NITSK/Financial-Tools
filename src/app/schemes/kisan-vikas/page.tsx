'use client';

import React, { useState } from 'react';
import {
  Leaf, Percent, Calendar, Lock,
  TrendingUp, FileText, UserCheck, Info,
  ChevronDown, ChevronUp, CheckCircle,
  Banknote, Coins, ArrowUpDown
} from 'lucide-react';

// Constants
const KVP_DETAILS = {
  interestRate: '7.5%',
  minInvestment: '₹1,000',
  maxInvestment: 'No upper limit',
  doublingPeriod: '115 months (9 years 7 months)',
  taxStatus: 'Interest taxable but no TDS'
};

const FEATURES = [
  {
    icon: Leaf,
    title: 'Government Backed',
    description: 'Issued by Government of India through post offices'
  },
  {
    icon: Percent,
    title: 'Fixed Returns',
    description: 'Guaranteed returns with predetermined doubling period'
  },
  {
    icon: Calendar,
    title: 'Transferable',
    description: 'Can be transferred from one person to another'
  },
  {
    icon: UserCheck,
    title: 'Nomination Facility',
    description: 'Option to nominate beneficiaries'
  }
];

const BENEFITS = [
  {
    icon: CheckCircle,
    title: 'Safe Investment',
    description: '100% secure as it\'s backed by Government of India'
  },
  {
    icon: TrendingUp,
    title: 'Predictable Growth',
    description: 'Amount doubles in 115 months at current rates'
  },
  {
    icon: Lock,
    title: 'No Market Risk',
    description: 'Not linked to market fluctuations'
  },
  {
    icon: Coins,
    title: 'Easy Transfer',
    description: 'Can be gifted or transferred to family members'
  }
];

const ELIGIBILITY = [
  'Indian residents (individuals)',
  'Can be purchased for minors',
  'Single or joint holding (max 3 adults)',
  'HUFs and NRIs not eligible'
];

const FAQS = [
  {
    q: 'How is KVP interest calculated?',
    a: 'Interest compounds annually. Currently, ₹1,000 invested grows to ₹2,000 in 115 months at 7.5% p.a.'
  },
  {
    q: 'Can I withdraw KVP before maturity?',
    a: 'Yes, after 2.5 years (30 months) with identity proof. Early withdrawal not permitted before 30 months.'
  },
  {
    q: 'Is KVP interest taxable?',
    a: 'Yes, interest is taxable as per your income tax slab but no TDS is deducted.'
  },
  {
    q: 'Where can I buy Kisan Vikas Patra?',
    a: 'Available at all post offices across India. Need KYC documents and minimum ₹1,000 investment.'
  }
];

// Components
const Header = () => (
  <header className="bg-gradient-to-r from-green-700 to-teal-700 text-white pt-28 pb-16 px-4 md:px-8 lg:px-16 relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-full opacity-10">
      <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full"></div>
      <div className="absolute bottom-10 right-20 w-40 h-40 bg-white rounded-full"></div>
    </div>
    
    <div className="max-w-7xl mx-auto text-center relative z-10">
      <div className="flex justify-center mb-4">
        <Leaf className="w-12 h-12 text-white" />
      </div>
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight">
        Kisan Vikas Patra (KVP)
      </h1>
      <p className="text-lg md:text-xl text-green-100 max-w-3xl mx-auto">
        Government-backed savings certificate that doubles your money in 115 months
      </p>
    </div>
  </header>
);

const HighlightsSection = () => (
  <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-12">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-green-50 p-6 rounded-lg border border-green-100">
        <div className="flex items-center mb-3">
          <Percent className="w-6 h-6 text-green-600 mr-2" />
          <h3 className="text-xl font-bold text-gray-800">Interest Rate</h3>
        </div>
        <p className="text-3xl font-bold text-green-600">7.5%</p>
        <p className="text-gray-600 mt-1">compounded annually</p>
      </div>
      
      <div className="bg-teal-50 p-6 rounded-lg border border-teal-100">
        <div className="flex items-center mb-3">
          <Calendar className="w-6 h-6 text-teal-600 mr-2" />
          <h3 className="text-xl font-bold text-gray-800">Doubling Period</h3>
        </div>
        <p className="text-2xl font-bold text-teal-600">115 Months</p>
        <p className="text-gray-600 mt-1">(~9 years 7 months)</p>
      </div>
      
      <div className="bg-blue-50 p-6 rounded-lg border border-blue-100">
        <div className="flex items-center mb-3">
          <Banknote className="w-6 h-6 text-blue-600 mr-2" />
          <h3 className="text-xl font-bold text-gray-800">Investment Range</h3>
        </div>
        <p className="text-2xl font-bold text-blue-600">₹1,000+</p>
        <p className="text-gray-600 mt-1">No upper limit</p>
      </div>
    </div>
  </div>
);

const FeaturesBenefitsSection = () => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">Key Features</h2>
      <div className="space-y-6">
        {FEATURES.map((feature, index) => (
          <div key={index} className="flex items-start">
            <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-teal-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
              <feature.icon className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
    
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">Benefits</h2>
      <div className="space-y-6">
        {BENEFITS.map((benefit, index) => (
          <div key={index} className="flex items-start">
            <div className="w-12 h-12 bg-gradient-to-br from-teal-100 to-blue-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
              <benefit.icon className="w-6 h-6 text-teal-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const EligibilitySection = () => (
  <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-12">
    <div className="flex items-center mb-6">
      <UserCheck className="w-8 h-8 text-green-600 mr-3" />
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Eligibility Criteria</h2>
    </div>
    <div className="space-y-3">
      {ELIGIBILITY.map((item, index) => (
        <div key={index} className="flex items-center">
          <CheckCircle className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
          <span className="text-gray-700">{item}</span>
        </div>
      ))}
    </div>
  </div>
);

const FAQSection = () => {
  const [expandedFAQ, setExpandedFAQ] = useState(null);

  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-12">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">Frequently Asked Questions</h2>
      <div className="space-y-4">
        {FAQS.map((faq, index) => (
          <div key={index} className="border border-gray-200 rounded-lg">
            <button
              onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
              className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <span className="font-medium text-gray-800">{faq.q}</span>
              {expandedFAQ === index ? <ChevronUp className="w-5 h-5 text-green-600" /> : <ChevronDown className="w-5 h-5 text-green-600" />}
            </button>
            {expandedFAQ === index && (
              <div className="px-6 pb-4">
                <p className="text-gray-600">{faq.a}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default function KVPPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 font-sans antialiased">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-12">
        <HighlightsSection />
        <FeaturesBenefitsSection />
        <EligibilitySection />
        <FAQSection />
      </main>
    </div>
  );
}