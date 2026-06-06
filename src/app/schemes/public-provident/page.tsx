'use client';

import React, { useState } from 'react';
import {
  Shield, Percent, Calendar, Lock,
  TrendingUp, FileText, UserCheck, Info,
  ChevronDown, ChevronUp, CheckCircle,
  Banknote, Coins, ArrowUpDown
} from 'lucide-react';

// Constants
const PPF_DETAILS = {
  interestRate: '7.1%',
  minInvestment: '₹500/year',
  maxInvestment: '₹1.5 lakh/year',
  tenure: '15 years (extendable in blocks of 5 years)',
  taxBenefit: 'E-E-E (Exempt-Exempt-Exempt) under Section 80C'
};

const FEATURES = [
  {
    icon: Shield,
    title: 'Sovereign Guarantee',
    description: 'Backed by Government of India with 100% safety'
  },
  {
    icon: Percent,
    title: 'Tax-Free Returns',
    description: 'Interest earned and maturity amount completely tax-free'
  },
  {
    icon: Calendar,
    title: 'Long-Term Savings',
    description: '15-year tenure helps build substantial corpus'
  },
  {
    icon: UserCheck,
    title: 'Nomination Facility',
    description: 'Can nominate family members for the account'
  }
];

const BENEFITS = [
  {
    icon: CheckCircle,
    title: 'Tax Savings',
    description: 'Investments eligible for ₹1.5 lakh deduction under Section 80C'
  },
  {
    icon: TrendingUp,
    title: 'Compound Growth',
    description: 'Interest compounded annually and tax-free'
  },
  {
    icon: Lock,
    title: 'Retirement Planning',
    description: 'Ideal for long-term wealth creation'
  },
  {
    icon: Coins,
    title: 'Partial Withdrawals',
    description: 'Allowed from 7th financial year (with conditions)'
  }
];

const ELIGIBILITY = [
  'Indian residents (individuals)',
  'Can be opened for minors by guardians',
  'Only one account per individual (except minor accounts)',
  'NRIs not eligible (existing accounts continue till maturity)'
];

const FAQS = [
  {
    q: 'How is PPF interest calculated?',
    a: 'Interest is calculated monthly on the lowest balance between 5th and last day of month, compounded annually at 7.1% (current rate).'
  },
  {
    q: 'Can I extend my PPF account after 15 years?',
    a: 'Yes, you can extend in blocks of 5 years with or without further contributions.'
  },
  {
    q: 'What are the withdrawal rules?',
    a: 'Partial withdrawals allowed from 7th year (max 50% of balance at end of 4th preceding year). Full withdrawal only at maturity.'
  },
  {
    q: 'Where can I open a PPF account?',
    a: 'At post offices or authorized banks (SBI, HDFC, ICICI etc.). Need Form A, KYC documents and initial deposit.'
  }
];

// Components
const Header = () => (
  <header className="bg-gradient-to-r from-blue-800 to-indigo-800 text-white pt-28 pb-16 px-4 md:px-8 lg:px-16 relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-full opacity-10">
      <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full"></div>
      <div className="absolute bottom-10 right-20 w-40 h-40 bg-white rounded-full"></div>
    </div>
    
    <div className="max-w-7xl mx-auto text-center relative z-10">
      <div className="flex justify-center mb-4">
        <Shield className="w-12 h-12 text-white" />
      </div>
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight">
        Public Provident Fund (PPF)
      </h1>
      <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto">
        Long-term tax-free savings with 7.1% interest and sovereign guarantee
      </p>
    </div>
  </header>
);

const HighlightsSection = () => (
  <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-12">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-blue-50 p-6 rounded-lg border border-blue-100">
        <div className="flex items-center mb-3">
          <Percent className="w-6 h-6 text-blue-600 mr-2" />
          <h3 className="text-xl font-bold text-gray-800">Interest Rate</h3>
        </div>
        <p className="text-3xl font-bold text-blue-600">7.1%</p>
        <p className="text-gray-600 mt-1">compounded annually</p>
      </div>
      
      <div className="bg-indigo-50 p-6 rounded-lg border border-indigo-100">
        <div className="flex items-center mb-3">
          <Calendar className="w-6 h-6 text-indigo-600 mr-2" />
          <h3 className="text-xl font-bold text-gray-800">Tenure</h3>
        </div>
        <p className="text-2xl font-bold text-indigo-600">15 Years</p>
        <p className="text-gray-600 mt-1">Extendable in 5-year blocks</p>
      </div>
      
      <div className="bg-teal-50 p-6 rounded-lg border border-teal-100">
        <div className="flex items-center mb-3">
          <Banknote className="w-6 h-6 text-teal-600 mr-2" />
          <h3 className="text-xl font-bold text-gray-800">Investment Range</h3>
        </div>
        <p className="text-2xl font-bold text-teal-600">₹500 - ₹1.5 lakh</p>
        <p className="text-gray-600 mt-1">per financial year</p>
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
            <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
              <feature.icon className="w-6 h-6 text-blue-600" />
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
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-teal-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
              <benefit.icon className="w-6 h-6 text-indigo-600" />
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
      <UserCheck className="w-8 h-8 text-blue-600 mr-3" />
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Eligibility Criteria</h2>
    </div>
    <div className="space-y-3">
      {ELIGIBILITY.map((item, index) => (
        <div key={index} className="flex items-center">
          <CheckCircle className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0" />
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
              {expandedFAQ === index ? <ChevronUp className="w-5 h-5 text-blue-600" /> : <ChevronDown className="w-5 h-5 text-blue-600" />}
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

export default function PPFPage() {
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