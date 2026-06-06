'use client';

import React, { useState } from 'react';
import { 
  User, Shield, Percent, Calendar, 
  Coins, FileText, TrendingUp, Info, 
  ChevronDown, ChevronUp, Search, Banknote,
  Lock, Clock, ArrowUpDown, CheckCircle
} from 'lucide-react';

// Constants
const SCHEME_DETAILS = {
  interestRate: '8.2%',
  minInvestment: '₹1,000',
  maxInvestment: '₹30 lakh',
  tenure: '5 years (extendable by 3 more years)',
  interestPayment: 'Quarterly',
  taxBenefits: 'Tax deduction under Section 80C up to ₹1.5 lakh'
};

const FEATURES = [
  {
    icon: Percent,
    title: 'Higher Interest Rate',
    description: '8.2% p.a. - significantly higher than regular FDs'
  },
  {
    icon: Coins,
    title: 'Quarterly Payouts',
    description: 'Interest credited directly to your account every quarter'
  },
  {
    icon: Shield,
    title: 'Government Backed',
    description: '100% secure as it\'s backed by Government of India'
  },
  {
    icon: User,
    title: 'Joint Account',
    description: 'Can be opened jointly with spouse'
  }
];

const ELIGIBILITY = [
  'Individuals aged 60 years or above',
  'Retirees aged 55-60 years under VRS (with specified conditions)',
  'NRIs not eligible',
  'Can be opened individually or jointly with spouse'
];

const DOCUMENTS_REQUIRED = [
  'Proof of Age (PAN, Aadhaar, Passport, etc.)',
  'Proof of Address',
  'Passport size photographs (2 copies)',
  'Retirement proof for VRS applicants',
  'PAN Card (mandatory)'
];

const FAQS = [
  {
    q: 'What is the current interest rate for SCSS?',
    a: 'The current interest rate is 8.2% per annum, payable quarterly. Rates are revised every quarter by the government.'
  },
  {
    q: 'Can I extend my SCSS account after maturity?',
    a: 'Yes, you can extend for 3 more years by submitting an application within 1 year of maturity.'
  },
  {
    q: 'Is premature withdrawal allowed?',
    a: 'Yes, after 1 year with penalty: 1.5% deduction if closed between 1-2 years, 1% if closed after 2 years.'
  },
  {
    q: 'Is the interest taxable?',
    a: 'Yes, interest is fully taxable. TDS is deducted if interest exceeds ₹50,000 in a financial year.'
  }
];

// Components
const Header = () => (
    <header className="bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white pt-28 pb-16 px-4 md:px-8 lg:px-16 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full"></div>
        <div className="absolute bottom-10 right-20 w-40 h-40 bg-white rounded-full"></div>
        <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-white rounded-full"></div>
      </div>
      
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight">
          Senior Citizen Savings Scheme (SCSS)        </h1>
        <p className="text-lg md:text-xl text-teal-100 max-w-3xl mx-auto">
        Secure quarterly income with 8.2% interest and tax benefits for senior citizens
        </p>
      </div>
    </header>
  );

const HighlightsSection = () => (
  <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-12">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-amber-50 p-6 rounded-lg border border-amber-100">
        <div className="flex items-center mb-3">
          <Percent className="w-6 h-6 text-amber-600 mr-2" />
          <h3 className="text-xl font-bold text-gray-800">Interest Rate</h3>
        </div>
        <p className="text-3xl font-bold text-amber-600">8.2%</p>
        <p className="text-gray-600 mt-1">per annum, paid quarterly</p>
      </div>
      
      <div className="bg-orange-50 p-6 rounded-lg border border-orange-100">
        <div className="flex items-center mb-3">
          <Banknote className="w-6 h-6 text-orange-600 mr-2" />
          <h3 className="text-xl font-bold text-gray-800">Investment Range</h3>
        </div>
        <p className="text-2xl font-bold text-orange-600">₹1,000 - ₹30 lakh</p>
        <p className="text-gray-600 mt-1">Maximum investment limit</p>
      </div>
      
      <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-100">
        <div className="flex items-center mb-3">
          <Calendar className="w-6 h-6 text-yellow-600 mr-2" />
          <h3 className="text-xl font-bold text-gray-800">Tenure</h3>
        </div>
        <p className="text-2xl font-bold text-yellow-600">5 Years</p>
        <p className="text-gray-600 mt-1">Extendable by 3 more years</p>
      </div>
    </div>
  </div>
);

const FeaturesSection = () => (
  <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-12">    <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">Key Features</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {FEATURES.map((feature, index) => (
        <div key={index} className="border border-gray-200 rounded-lg p-6">
          <div className="w-12 h-12 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center mb-4">
            <feature.icon className="w-6 h-6 text-amber-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">{feature.title}</h3>
          <p className="text-gray-600">{feature.description}</p>
        </div>
      ))}
    </div>
  </div>
);

const EligibilityDocumentsSection = () => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg">
      <div className="flex items-center mb-6">
        <User className="w-8 h-8 text-amber-600 mr-3" />
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Eligibility Criteria</h2>
      </div>
      <div className="space-y-3">
        {ELIGIBILITY.map((item, index) => (
          <div key={index} className="flex items-center">
            <CheckCircle className="w-5 h-5 text-amber-600 mr-3 flex-shrink-0" />
            <span className="text-gray-700">{item}</span>
          </div>
        ))}
      </div>
    </div>
    
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg">
      <div className="flex items-center mb-6">
        <FileText className="w-8 h-8 text-orange-600 mr-3" />
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Required Documents</h2>
      </div>
      <div className="space-y-3">
        {DOCUMENTS_REQUIRED.map((doc, index) => (
          <div key={index} className="flex items-center">
            <CheckCircle className="w-5 h-5 text-orange-600 mr-3 flex-shrink-0" />
            <span className="text-gray-700">{doc}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const TaxBenefitsSection = () => (
  <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-12">    <div className="flex items-center mb-6">
      <Percent className="w-8 h-8 text-green-600 mr-3" />
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Tax Benefits</h2>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-green-50 p-6 rounded-lg">
        <h3 className="text-xl font-semibold text-gray-800 mb-3">Section 80C Deduction</h3>
        <p className="text-gray-700">
          Investments up to ₹1.5 lakh qualify for tax deduction under Section 80C of Income Tax Act.
        </p>
      </div>
      <div className="bg-blue-50 p-6 rounded-lg">
        <h3 className="text-xl font-semibold text-gray-800 mb-3">TDS Applicability</h3>
        <p className="text-gray-700">
          TDS deducted at 10% if interest exceeds ₹50,000 annually (₹10,000 for non-PAN holders).
        </p>
      </div>
    </div>
  </div>
);

const FAQSection = () => {
  const [expandedFAQ, setExpandedFAQ] = useState(null);
  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-12">      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">Frequently Asked Questions</h2>
      <div className="space-y-4">
        {FAQS.map((faq, index) => (
          <div key={index} className="border border-gray-200 rounded-lg">
            <button
              onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
              className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <span className="font-medium text-gray-800">{faq.q}</span>
              {expandedFAQ === index ? <ChevronUp className="w-5 h-5 text-amber-600" /> : <ChevronDown className="w-5 h-5 text-amber-600" />}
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

const SeniorCitizenSavingsScheme = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 font-sans antialiased">
      <Header />
      <main className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-12">
        <HighlightsSection />
        <FeaturesSection />
        <EligibilityDocumentsSection />
        <TaxBenefitsSection />
        <FAQSection />
      </main>
    </div>
  );
};

export default SeniorCitizenSavingsScheme;