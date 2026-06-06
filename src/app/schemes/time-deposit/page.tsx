'use client';

import React, { useState } from 'react';
import { 
  Clock, Lock, Percent, Calendar, 
  Shield, Banknote, TrendingUp, Info, 
  ChevronDown, ChevronUp, Search, Coins
} from 'lucide-react';

// Constants
const BANK_DATA = {
  topBanks: [
    { name: 'SBI Time Deposit', rate: '6.5%', minAmount: '₹1,000', tenure: '7 days - 10 years', penalty: '0.5-1%' },
    { name: 'HDFC TD', rate: '6.6%', minAmount: '₹5,000', tenure: '1-10 years', penalty: '1%' },
    { name: 'ICICI Fixed Deposit', rate: '6.7%', minAmount: '₹10,000', tenure: '7 days - 10 years', penalty: '1%' },
    { name: 'Axis Bank TD', rate: '6.5%', minAmount: '₹5,000', tenure: '1 month - 10 years', penalty: '1%' },
    { name: 'PNB Time Deposit', rate: '6.4%', minAmount: '₹1,000', tenure: '7 days - 10 years', penalty: '0.5%' }
  ],
  smallFinance: [
    { name: 'Jana Small Finance Bank', rate: '8.2%', minAmount: '₹1,000', tenure: '1-10 years', penalty: '1%' },
    { name: 'Ujjivan Small Finance Bank', rate: '7.8%', minAmount: '₹1,000', tenure: '1-5 years', penalty: '1%' },
    { name: 'Equitas Small Finance Bank', rate: '7.6%', minAmount: '₹500', tenure: '1-10 years', penalty: '1%' }
  ]
};

const TD_TYPES = [
  {
    id: 'standard',
    name: 'Standard Time Deposit',
    icon: Clock,
    description: 'Fixed amount locked for a specific tenure with guaranteed returns',
    details: 'Standard TDs offer fixed interest rates for the entire tenure. Interest can be paid out monthly, quarterly, or at maturity.'
  },
  {
    id: 'tax-saving',
    name: 'Tax-Saving Time Deposit',
    icon: Percent,
    description: '5-year lock-in with tax benefits under Section 80C',
    details: 'Eligible for tax deduction up to ₹1.5 lakh. No premature withdrawal allowed. Interest is taxable.'
  },
  {
    id: 'senior',
    name: 'Senior Citizen TD',
    icon: Shield,
    description: 'Higher interest rates for investors aged 60+',
    details: 'Typically offers 0.5% higher interest than regular TDs. Special rates may apply for super seniors (80+).'
  },
  {
    id: 'flexible',
    name: 'Flexible Time Deposit',
    icon: Banknote,
    description: 'Allows partial withdrawals without breaking entire deposit',
    details: 'Higher liquidity than standard TDs. Remaining balance continues to earn TD interest rates.'
  }
];

const BENEFITS = [
  {
    icon: TrendingUp,
    title: 'Higher Returns',
    description: 'Better interest rates than regular savings accounts'
  },
  {
    icon: Lock,
    title: 'Capital Protection',
    description: 'Principal amount guaranteed (DICGC insured up to ₹5 lakh)'
  },
  {
    icon: Calendar,
    title: 'Flexible Tenures',
    description: 'Choose from 7 days up to 10 years'
  },
  {
    icon: Coins,
    title: 'Interest Options',
    description: 'Monthly, quarterly or cumulative payout choices'
  }
];

const FAQS = [
  {
    q: 'What is the difference between Time Deposit and Fixed Deposit?',
    a: 'Time Deposit is just another name for Fixed Deposit (FD). Both refer to the same financial product where you deposit money for a fixed tenure at a fixed interest rate.'
  },
  {
    q: 'Can I withdraw my Time Deposit before maturity?',
    a: 'Yes, but banks charge a penalty (typically 0.5-1% on the interest rate). Tax-saving TDs cannot be withdrawn before 5 years.'
  },
  {
    q: 'How is interest on Time Deposit taxed?',
    a: 'Interest is fully taxable as per your income tax slab. TDS is deducted if interest exceeds ₹40,000 (₹50,000 for seniors) annually.'
  },
  {
    q: 'Can I get a loan against my Time Deposit?',
    a: 'Yes, most banks offer loans up to 90% of the TD value at 1-2% above the deposit rate.'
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
          Time Deposit (TD) Guide         </h1>
        <p className="text-lg md:text-xl text-teal-100 max-w-3xl mx-auto">
        No lock-in savings with 4.0% interest and complete liquidity
        </p>
      </div>
    </header>
  );

const InterestRatesTable = () => {
  const [selectedCategory, setSelectedCategory] = useState('topBanks');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = BANK_DATA[selectedCategory].filter(bank => 
    bank.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-12">
      <div className="flex items-center mb-6">
        <Percent className="w-8 h-8 text-blue-600 mr-3" />
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Current TD Interest Rates</h2>
      </div>
      
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'topBanks', name: 'Top Banks', icon: Banknote },
            { id: 'smallFinance', name: 'Small Finance Banks', icon: TrendingUp }
          ].map(({ id, name, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setSelectedCategory(id)}
              className={`flex items-center px-4 py-2 rounded-full transition-all duration-200 ${
                selectedCategory === id 
                  ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white shadow-md' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Icon className="w-4 h-4 mr-2" />
              {name}
            </button>
          ))}
        </div>
        
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search banks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-blue-50 to-indigo-50">
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Bank Name</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Interest Rate</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Min. Amount</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Tenure Options</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Premature Penalty</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((bank, index) => (
              <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="px-4 py-3 font-medium text-gray-800">{bank.name}</td>
                <td className="px-4 py-3 text-blue-600 font-semibold">{bank.rate}</td>
                <td className="px-4 py-3">{bank.minAmount}</td>
                <td className="px-4 py-3">{bank.tenure}</td>
                <td className="px-4 py-3 text-red-500">{bank.penalty}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm text-blue-800">
          <strong>Note:</strong> Rates shown are for general public and for deposits below ₹2 crore. Senior citizens typically get 0.5% higher rates. Last updated: July 2025.
        </p>
      </div>
    </div>
  );
};

const TypesOfTD = () => {
  const [expandedType, setExpandedType] = useState(null);

  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-12">
      <div className="flex items-center mb-6">
        <Info className="w-8 h-8 text-blue-600 mr-3" />
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Types of Time Deposits</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {TD_TYPES.map((type) => (
          <div key={type.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mr-4">
                  <type.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800">{type.name}</h3>
              </div>
              <button
                onClick={() => setExpandedType(expandedType === type.id ? null : type.id)}
                className="text-blue-600 hover:text-blue-800 transition-colors"
              >
                {expandedType === type.id ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
              </button>
            </div>
            
            <p className="text-gray-600 mb-4">{type.description}</p>
            
            {expandedType === type.id && (
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-700">{type.details}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const BenefitsSection = () => (
  <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-12">
    <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">Benefits of Time Deposits</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {BENEFITS.map((benefit, index) => (
        <div key={index} className="border border-gray-200 rounded-lg p-6">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-teal-100 rounded-full flex items-center justify-center mb-4">
            <benefit.icon className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">{benefit.title}</h3>
          <p className="text-gray-600">{benefit.description}</p>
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

const TimeDepositPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 font-sans antialiased">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-12">
        <InterestRatesTable />
        <TypesOfTD />
        <BenefitsSection />
        <FAQSection />
      </main>
    </div>
  );
};

export default TimeDepositPage;