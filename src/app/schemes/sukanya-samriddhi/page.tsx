'use client';

import React, { useState } from 'react';
import {
  Gift, Percent, Calendar, Lock,
  TrendingUp, FileText, UserCheck, Info,
  ChevronDown, ChevronUp, CheckCircle,
  Banknote, Coins, ArrowUpDown
} from 'lucide-react';

// Constants
const SSY_DETAILS = {
  interestRate: '8.2%',
  minInvestment: '₹250/year',
  maxInvestment: '₹1.5 lakh/year',
  tenure: '21 years or until girl turns 18 + 10 years maturity',
  taxBenefit: 'E-E-E (Exempt-Exempt-Exempt) under Section 80C'
};

const FEATURES = [
  {
    icon: Gift,
    title: 'Girl Child Focused',
    description: 'Exclusively for benefit of girl children below 10 years'
  },
  {
    icon: Percent,
    title: 'Highest Returns',
    description: 'Currently offers highest interest among small savings schemes'
  },
  {
    icon: Calendar,
    title: 'Long-Term Growth',
    description: '21-year tenure helps build substantial education/marriage corpus'
  },
  {
    icon: UserCheck,
    title: 'Parental Control',
    description: 'Operated by parent/guardian until girl turns 18'
  }
];

const BENEFITS = [
  {
    icon: CheckCircle,
    title: 'Tax Free Returns',
    description: 'Interest and maturity amount completely tax-free'
  },
  {
    icon: TrendingUp,
    title: 'Compound Growth',
    description: 'Interest compounded annually for maximum growth'
  },
  {
    icon: Lock,
    title: 'Government Backed',
    description: '100% secure as it\'s backed by Government of India'
  },
  {
    icon: Coins,
    title: 'Partial Withdrawals',
    description: '50% withdrawal allowed after girl turns 18 for education'
  }
];

const ELIGIBILITY = [
  'Girl child below 10 years age',
  'Indian residents only',
  'Maximum two accounts per family (exception for twins/triplets)',
  'Can be opened by parents/legal guardians'
];

const FAQS = [
  {
    q: 'What documents are needed to open SSY account?',
    a: 'Birth certificate of girl child, KYC documents of guardian, and initial deposit of ₹250-₹1.5 lakh.'
  },
  {
    q: 'Can I open SSY for my adopted daughter?',
    a: 'Yes, adopted daughters are eligible with proper adoption documents.'
  },
  {
    q: 'What happens if minimum ₹250 is not deposited in a year?',
    a: 'Account becomes inactive but can be revived with ₹50 penalty plus minimum deposit for inactive years.'
  },
  {
    q: 'Can NRIs open SSY accounts?',
    a: 'No, only Indian residents can open SSY accounts. NRIs with existing accounts must close them.'
  }
];

// Components
const Header = () => (
  <header className="bg-gradient-to-r from-pink-700 to-purple-700 text-white pt-28 pb-16 px-4 md:px-8 lg:px-16 relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-full opacity-10">
      <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full"></div>
      <div className="absolute bottom-10 right-20 w-40 h-40 bg-white rounded-full"></div>
    </div>
    
    <div className="max-w-7xl mx-auto text-center relative z-10">
      <div className="flex justify-center mb-4">
        <Gift className="w-12 h-12 text-white" />
      </div>
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight">
        Sukanya Samriddhi Yojana (SSY)
      </h1>
      <p className="text-lg md:text-xl text-pink-100 max-w-3xl mx-auto">
        Special savings scheme for girl children with 8.2% interest and tax benefits
      </p>
    </div>
  </header>
);

const HighlightsSection = () => (
  <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-12">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-pink-50 p-6 rounded-lg border border-pink-100">
        <div className="flex items-center mb-3">
          <Percent className="w-6 h-6 text-pink-600 mr-2" />
          <h3 className="text-xl font-bold text-gray-800">Interest Rate</h3>
        </div>
        <p className="text-3xl font-bold text-pink-600">8.2%</p>
        <p className="text-gray-600 mt-1">compounded annually</p>
      </div>
      
      <div className="bg-purple-50 p-6 rounded-lg border border-purple-100">
        <div className="flex items-center mb-3">
          <Calendar className="w-6 h-6 text-purple-600 mr-2" />
          <h3 className="text-xl font-bold text-gray-800">Tenure</h3>
        </div>
        <p className="text-2xl font-bold text-purple-600">21 Years</p>
        <p className="text-gray-600 mt-1">Or until marriage after 18</p>
      </div>
      
      <div className="bg-blue-50 p-6 rounded-lg border border-blue-100">
        <div className="flex items-center mb-3">
          <Banknote className="w-6 h-6 text-blue-600 mr-2" />
          <h3 className="text-xl font-bold text-gray-800">Investment Range</h3>
        </div>
        <p className="text-2xl font-bold text-blue-600">₹250 - ₹1.5 lakh</p>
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
            <div className="w-12 h-12 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
              <feature.icon className="w-6 h-6 text-pink-600" />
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
            <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
              <benefit.icon className="w-6 h-6 text-purple-600" />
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
      <UserCheck className="w-8 h-8 text-pink-600 mr-3" />
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Eligibility Criteria</h2>
    </div>
    <div className="space-y-3">
      {ELIGIBILITY.map((item, index) => (
        <div key={index} className="flex items-center">
          <CheckCircle className="w-5 h-5 text-pink-600 mr-3 flex-shrink-0" />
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
              {expandedFAQ === index ? <ChevronUp className="w-5 h-5 text-pink-600" /> : <ChevronDown className="w-5 h-5 text-pink-600" />}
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

export default function SSYPage() {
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