'use client';

import React, { useState } from 'react';
import { 
  FileText, Percent, Calendar, Lock,
  Shield, TrendingUp, UserCheck, Info,
  ChevronDown, ChevronUp, CheckCircle,
  Banknote, Coins, ArrowUpDown
} from 'lucide-react';

// Constants
const NSC_DETAILS = {
  interestRate: '7.7%',
  minInvestment: '₹1,000',
  maxInvestment: 'No upper limit',
  tenure: '5 years',
  interestCompounding: 'Annually compounded',
  taxBenefit: 'Eligible under Section 80C'
};

const FEATURES = [
  {
    icon: Percent,
    title: 'Fixed Returns',
    description: 'Guaranteed interest rate for entire tenure'
  },
  {
    icon: Shield,
    title: 'Government Backed',
    description: '100% secure as it\'s backed by Government of India'
  },
  {
    icon: FileText,
    title: 'No TDS',
    description: 'Tax deducted at source not applicable'
  },
  {
    icon: UserCheck,
    title: 'Joint Holding',
    description: 'Can be held individually or jointly'
  }
];

const BENEFITS = [
  {
    icon: CheckCircle,
    title: 'Tax Savings',
    description: 'Investment eligible for deduction under Section 80C'
  },
  {
    icon: TrendingUp,
    title: 'Compound Growth',
    description: 'Interest compounded annually and reinvested'
  },
  {
    icon: Lock,
    title: 'Capital Protection',
    description: 'Principal amount completely secure'
  },
  {
    icon: Coins,
    title: 'Loan Collateral',
    description: 'Can be used as security for loans'
  }
];

const ELIGIBILITY = [
  'Indian residents above 18 years',
  'Can be purchased by individuals',
  'Guardians can purchase for minors',
  'HUFs and NRIs not eligible'
];

const FAQS = [
  {
    q: 'How is NSC interest calculated?',
    a: 'Interest is compounded annually and automatically reinvested. Current rate is 7.7% p.a. for 2025-26.'
  },
  {
    q: 'Can I withdraw NSC before maturity?',
    a: 'Premature withdrawal only allowed in specific cases like court orders or death of holder. Normal cases have 5-year lock-in.'
  },
  {
    q: 'Is NSC interest taxable?',
    a: 'Yes, but only upon maturity. The accrued interest each year is eligible for Section 80C benefit in subsequent years.'
  },
  {
    q: 'Where can I buy NSC certificates?',
    a: 'Available at all post offices across India. Need to fill Form NC-32 and provide KYC documents.'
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
        <FileText className="w-12 h-12 text-white" />
      </div>
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight">
        National Savings Certificate (NSC)
      </h1>
      <p className="text-lg md:text-xl text-green-100 max-w-3xl mx-auto">
        Safe 5-year investment with 7.7% interest and tax benefits under Section 80C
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
        <p className="text-3xl font-bold text-green-600">7.7%</p>
        <p className="text-gray-600 mt-1">compounded annually</p>
      </div>
      
      <div className="bg-teal-50 p-6 rounded-lg border border-teal-100">
        <div className="flex items-center mb-3">
          <Calendar className="w-6 h-6 text-teal-600 mr-2" />
          <h3 className="text-xl font-bold text-gray-800">Tenure</h3>
        </div>
        <p className="text-3xl font-bold text-teal-600">5 Years</p>
        <p className="text-gray-600 mt-1">Fixed lock-in period</p>
      </div>
      
      <div className="bg-blue-50 p-6 rounded-lg border border-blue-100">
        <div className="flex items-center mb-3">
          <Banknote className="w-6 h-6 text-blue-600 mr-2" />
          <h3 className="text-xl font-bold text-gray-800">Investment</h3>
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

export default function NSCPage() {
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