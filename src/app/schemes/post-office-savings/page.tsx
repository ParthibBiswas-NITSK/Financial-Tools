'use client';

import React, { useState } from 'react';
import { 
  Mailbox, Wallet, Percent, Clock, 
  ArrowUpDown, CheckCircle, AlertCircle, 
  Info, ChevronDown, ChevronUp, Search
} from 'lucide-react';

// Constants
const FEATURES = [
  {
    icon: Wallet,
    title: 'Easy Access',
    description: 'Withdraw money anytime without penalties'
  },
  {
    icon: Percent,
    title: 'Interest Rate',
    description: '4.0% per annum, compounded annually'
  },
  {
    icon: Clock,
    title: 'No Lock-in Period',
    description: 'Complete liquidity with no fixed tenure'
  },
  {
    icon: ArrowUpDown,
    title: 'Unlimited Transactions',
    description: 'No restrictions on number of deposits/withdrawals'
  }
];

const BENEFITS = [
  {
    icon: CheckCircle,
    title: 'Government Backed',
    description: '100% secure as it\'s backed by Government of India'
  },
  {
    icon: CheckCircle,
    title: 'Tax Benefits',
    description: 'Interest exempt up to ₹10,000 under Section 80TTA'
  },
  {
    icon: CheckCircle,
    title: 'Nomination Facility',
    description: 'Option to add nominee for the account'
  },
  {
    icon: CheckCircle,
    title: 'Wide Accessibility',
    description: 'Available at over 1.5 lakh post offices nationwide'
  }
];

const COMPARISON = [
  {
    feature: 'Interest Rate',
    postOffice: '4.0%',
    banks: '2.5-4.0%'
  },
  {
    feature: 'Minimum Balance',
    postOffice: '₹500',
    banks: '₹1000-5000'
  },
  {
    feature: 'Tax Exemption',
    postOffice: '₹10,000',
    banks: '₹10,000'
  },
  {
    feature: 'Safety',
    postOffice: 'Govt. Guaranteed',
    banks: 'DICGC insured'
  }
];

const FAQS = [
  {
    q: 'How to open a Post Office Savings Account?',
    a: 'Visit any post office with KYC documents (Aadhaar, PAN, address proof) and ₹500 minimum deposit. Fill the application form and submit with passport photos.'
  },
  {
    q: 'What is the interest payment frequency?',
    a: 'Interest is calculated daily and credited to your account annually on March 31.'
  },
  {
    q: 'Can I transfer my account to another post office?',
    a: 'Yes, you can transfer your account to any other post office in India by submitting a transfer application.'
  },
  {
    q: 'Is there any age limit for opening an account?',
    a: 'Single accounts can be opened by anyone above 10 years. For minors below 10, accounts can be opened by guardians.'
  }
];

// Components
const Header = () =>(
    <header className="bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white pt-28 pb-16 px-4 md:px-8 lg:px-16 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full"></div>
        <div className="absolute bottom-10 right-20 w-40 h-40 bg-white rounded-full"></div>
        <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-white rounded-full"></div>
      </div>
      
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight">
        Post Office Savings Account
        </h1>
        <p className="text-lg md:text-xl text-teal-100 max-w-3xl mx-auto">
        No lock-in savings with 4.0% interest and complete liquidity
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
        <p className="text-3xl font-bold text-green-600">4.0%</p>
        <p className="text-gray-600 mt-1">per annum, compounded annually</p>
      </div>
      
      <div className="bg-blue-50 p-6 rounded-lg border border-blue-100">
        <div className="flex items-center mb-3">
          <Clock className="w-6 h-6 text-blue-600 mr-2" />
          <h3 className="text-xl font-bold text-gray-800">Withdrawal</h3>
        </div>
        <p className="text-3xl font-bold text-blue-600">Anytime</p>
        <p className="text-gray-600 mt-1">No lock-in period</p>
      </div>
      
      <div className="bg-teal-50 p-6 rounded-lg border border-teal-100">
        <div className="flex items-center mb-3">
          <Wallet className="w-6 h-6 text-teal-600 mr-2" />
          <h3 className="text-xl font-bold text-gray-800">Minimum Balance</h3>
        </div>
        <p className="text-3xl font-bold text-teal-600">₹500</p>
        <p className="text-gray-600 mt-1">Initial deposit required</p>
      </div>
    </div>
  </div>
);

const FeaturesSection = () => (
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

const ComparisonSection = () => (
  <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-12">
    <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">Post Office vs Bank Savings Accounts</h2>
    
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="bg-gradient-to-r from-green-50 to-teal-50">
            <th className="px-4 py-3 text-left font-semibold text-gray-700">Feature</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-700">Post Office</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-700">Banks</th>
          </tr>
        </thead>
        <tbody>
          {COMPARISON.map((item, index) => (
            <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
              <td className="px-4 py-3 font-medium text-gray-800">{item.feature}</td>
              <td className="px-4 py-3 text-green-600 font-semibold">{item.postOffice}</td>
              <td className="px-4 py-3">{item.banks}</td>
            </tr>
          ))}
        </tbody>
      </table>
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
              {expandedFAQ === index ? <ChevronUp className="w-5 h-5 text-teal-600" /> : <ChevronDown className="w-5 h-5 text-teal-600" />}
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

const HowToOpenSection = () => (
  <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-12">
    <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">How to Open an Account</h2>
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="border border-gray-200 rounded-lg p-6">
        <div className="flex items-center mb-4">
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
            <span className="text-green-600 font-bold">1</span>
          </div>
          <h3 className="text-lg font-semibold">Visit Post Office</h3>
        </div>
        <p className="text-gray-600">Go to your nearest post office with required documents</p>
      </div>
      
      <div className="border border-gray-200 rounded-lg p-6">
        <div className="flex items-center mb-4">
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
            <span className="text-green-600 font-bold">2</span>
          </div>
          <h3 className="text-lg font-semibold">Submit Documents</h3>
        </div>
        <p className="text-gray-600">Provide KYC documents and passport photos</p>
      </div>
      
      <div className="border border-gray-200 rounded-lg p-6">
        <div className="flex items-center mb-4">
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
            <span className="text-green-600 font-bold">3</span>
          </div>
          <h3 className="text-lg font-semibold">Make Deposit</h3>
        </div>
        <p className="text-gray-600">Deposit minimum ₹500 to activate your account</p>
      </div>
    </div>
    
    <div className="mt-8 p-6 bg-blue-50 rounded-lg">
      <h3 className="text-xl font-semibold text-gray-800 mb-3">Required Documents</h3>
      <ul className="list-disc pl-5 space-y-2 text-gray-700">
        <li>Proof of Identity (Aadhaar, PAN, Voter ID, etc.)</li>
        <li>Proof of Address (Aadhaar, Utility bill, etc.)</li>
        <li>Passport size photographs (2 copies)</li>
        <li>Initial deposit amount (minimum ₹500)</li>
      </ul>
    </div>
  </div>
);

export default function POSavingsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 font-sans antialiased">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-12">
        <HighlightsSection />
        <FeaturesSection />
        <ComparisonSection />
        <HowToOpenSection />
        <FAQSection />
      </main>
    </div>
  );
}