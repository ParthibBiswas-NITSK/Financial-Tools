"use client";
import IncomeTaxCalculator from "../../../components/IncomeTaxCalculator";
import Head from "next/head";
export default function IncomeTaxCalculatorPage() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header Section */}
      <header className="bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white pt-28 pb-16 px-4 md:px-8 lg:px-16 relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full"></div>
          <div className="absolute bottom-10 right-20 w-40 h-40 bg-white rounded-full"></div>
          <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-white rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight">
            Income Tax Calculator
          </h1>
          <p className="text-lg md:text-xl text-teal-100 max-w-3xl mx-auto">
            Estimate your tax liability, compare old & new regimes, and plan smarter.
          </p>
        </div>
      </header>

      {/* Main Content Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="p-4 md:p-6 rounded-lg border border-gray-200 bg-white">
            <IncomeTaxCalculator />
          </div>
        </div>

        {/* Info Section (optional, like EMI page) */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">What is an Income Tax Calculator?</h2>
          <div className="prose prose-gray max-w-none text-gray-800 mb-6">
            <p>
              An Income Tax Calculator helps you estimate your annual tax liability quickly and easily. It allows you to compare your taxes under the old and new tax regimes, and helps you plan your deductions and investments better.
            </p>
            <p>
              By entering details like your income, deductions, exemptions, and other eligible tax-saving components, you can get an accurate estimate of the tax payable and make informed financial decisions.
            </p>
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">How to Use This Calculator</h2>
          <div className="prose prose-gray max-w-none text-gray-800">
            <ol className="list-decimal pl-6 space-y-2">
              <li>Enter your annual income and applicable deductions.</li>
              <li>Select your age group and residential status.</li>
              <li>Choose whether you want to compare old and new regimes.</li>
              <li>Get instant tax computation and breakdown of payable tax.</li>
            </ol>
            <p>
              You can adjust inputs as many times as needed and plan your taxes effectively.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}