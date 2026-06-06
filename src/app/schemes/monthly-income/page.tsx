'use client';

import React, { useState } from 'react';
import { 
  Calendar, Wallet, Percent, Coins,
  UserCheck, FileText, TrendingUp, Info, 
  ChevronDown, ChevronUp, Search, Banknote,
  Shield, Clock, ArrowUpDown, CheckCircle
} from 'lucide-react';

// Constants
const SCHEME_DETAILS = {
  interestRate: '7.4%',
  minInvestment: '₹1,000',
  maxInvestment: '₹4.5 lakh (single), ₹9 lakh (joint)',
  tenure: '5 years',
  interestPayment: 'Monthly',
  prematureClosure: {
    before1Year: 'No interest',
    after1Year: '2% penalty'
  }
};

const FEATURES = [
  {
    icon: Coins,
    title: 'Monthly Payouts',
    description: 'Fixed interest paid directly to your savings account each month'
  },
  {
    icon: Percent,
    title: 'Attractive Returns',
    description: 'Higher interest than regular savings accounts'
  },
  {
    icon: Shield,
    title: 'Government Backed',
    description: '100% secure as it\'s backed by Government of India'
  },
  {
    icon: UserCheck,
    title: 'Joint Accounts',
    description: 'Can be opened jointly with another individual'
  }
];

const ELIGIBILITY = [
  'Indian residents above 10 years of age',
  'Can be opened individually or jointly (max 3 persons)',
  'Guardians can open for minors',
  'NRIs not eligible'
];

const DOCUMENTS_REQUIRED = [
  'Proof of Identity (Aadhaar, PAN, Voter ID, etc.)',
  'Proof of Address',
  'Passport size photographs (2 copies)',
  'Post Office Savings Account (for interest credits)'
];

const FAQS = [
  {
    q: 'How is the interest calculated in MIS?',
    a: 'Interest is calculated monthly on the principal amount at the fixed rate, regardless of account balance.'
  },
  {
    q: 'Can I extend my MIS account after maturity?',
    a: 'Yes, you can extend for another 5 years by submitting an application within 1 year of maturity.'
  },
  {
    q: 'What happens if I need to withdraw early?',
    a: 'Premature closure allowed after 1 year with 2% penalty. Before 1 year, only principal is returned without interest.'
  },
  {
    q: 'Is the interest taxable?',
    a: 'Yes, interest is fully taxable under Income Tax Act. TDS is not deducted by Post Office.'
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
          Monthly Income Scheme           </h1>
        <p className="text-lg md:text-xl text-teal-100 max-w-3xl mx-auto">
        No lock-in savings with 4.0% interest and complete liquidity
        </p>
      </div>
    </header>
  );
const HighlightsSection = () => (
  <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-12">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-purple-50 p-6 rounded-lg border border-purple-100">
        <div className="flex items-center mb-3">
          <Percent className="w-6 h-6 text-purple-600 mr-2" />
          <h3 className="text-xl font-bold text-gray-800">Interest Rate</h3>
        </div>
        <p className="text-3xl font-bold text-purple-600">7.4%</p>
        <p className="text-gray-600 mt-1">per annum, paid monthly</p>
      </div>
      
      <div className="bg-green-50 p-6 rounded-lg border border-indigo-100">
        <div className="flex items-center mb-3">
          <Wallet className="w-6 h-6 text-indigo-600 mr-2" />
          <h3 className="text-xl font-bold text-gray-800">Investment Range</h3>
        </div>
        <p className="text-2xl font-bold text-indigo-600">₹1,000 - ₹4.5 lakh</p>
        <p className="text-gray-600 mt-1">(₹9 lakh for joint accounts)</p>
      </div>
      
      <div className="bg-blue-50 p-6 rounded-lg border border-blue-100">
        <div className="flex items-center mb-3">
          <Clock className="w-6 h-6 text-blue-600 mr-2" />
          <h3 className="text-xl font-bold text-gray-800">Tenure</h3>
        </div>
        <p className="text-3xl font-bold text-blue-600">5 Years</p>
        <p className="text-gray-600 mt-1">Extendable after maturity</p>
      </div>
    </div>
  </div>
);

const FeaturesSection = () => (
  <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-12">
    <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">Key Features</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {FEATURES.map((feature, index) => (
        <div key={index} className="border border-gray-200 rounded-lg p-6">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-full flex items-center justify-center mb-4">
            <feature.icon className="w-6 h-6 text-purple-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">{feature.title}</h3>
          <p className="text-gray-600">{feature.description}</p>
        </div>
      ))}
    </div>
  </div>
);

const EligibilityDocumentsSection = () => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg">
      <div className="flex items-center mb-6">
        <UserCheck className="w-8 h-8 text-purple-600 mr-3" />
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Eligibility Criteria</h2>
      </div>
      <div className="space-y-3">
        {ELIGIBILITY.map((item, index) => (
          <div key={index} className="flex items-center">
            <CheckCircle className="w-5 h-5 text-purple-600 mr-3 flex-shrink-0" />
            <span className="text-gray-700">{item}</span>
          </div>
        ))}
      </div>
    </div>
    
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg">
      <div className="flex items-center mb-6">
        <FileText className="w-8 h-8 text-indigo-600 mr-3" />
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Required Documents</h2>
      </div>
      <div className="space-y-3">
        {DOCUMENTS_REQUIRED.map((doc, index) => (
          <div key={index} className="flex items-center">
            <CheckCircle className="w-5 h-5 text-indigo-600 mr-3 flex-shrink-0" />
            <span className="text-gray-700">{doc}</span>
          </div>
        ))}
      </div>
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
              {expandedFAQ === index ? <ChevronUp className="w-5 h-5 text-purple-600" /> : <ChevronDown className="w-5 h-5 text-purple-600" />}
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

export default function MISPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 font-sans antialiased">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-12">
        <HighlightsSection />
        <FeaturesSection />
        <EligibilityDocumentsSection />
        <FAQSection />
      </main>
    </div>
  );
}