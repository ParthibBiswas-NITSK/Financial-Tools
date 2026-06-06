'use client';
import { Shield, Heart, Sparkles, TrendingUp } from "lucide-react";
export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header Section */}
      <header className="bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white pt-28 pb-16 px-4 md:px-8 lg:px-16 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full"></div>
          <div className="absolute bottom-10 right-20 w-40 h-40 bg-white rounded-full"></div>
          <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-white rounded-full"></div>
        </div>
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight">
            About Financial Tools Hub
          </h1>
          <p className="text-lg md:text-xl text-teal-100 max-w-3xl mx-auto">
            Empowering your financial decisions with clarity and confidence
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-4 md:p-6">
        {/* Main Content */}
        <div className="bg-white rounded-xl shadow-lg p-8 md:p-10 border border-blue-100">
          {/* Who We Are */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <div className="w-3 h-12 bg-gradient-to-b from-blue-600 to-teal-500 rounded-full mr-4"></div>
              <h2 className="text-3xl font-bold text-gray-800">Who We Are</h2>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">
              At <span className="font-bold text-blue-600">Financial Tools Hub</span>, we believe that financial clarity is for everyone. Whether you're planning your first fixed deposit, comparing mutual funds, or figuring out your EMI, we're here to make your financial decisions simpler, smarter, and stress-free.
            </p>
          </section>

          {/* Our Mission */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <div className="w-3 h-12 bg-gradient-to-b from-blue-600 to-teal-500 rounded-full mr-4"></div>
              <h2 className="text-3xl font-bold text-gray-800">Our Mission</h2>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">
              We aim to empower individuals and businesses to make informed financial choices. By bringing together powerful calculators, comparison tools, and transparent data, we help you understand your options clearly — all in one place.
            </p>
          </section>

          {/* What We Do */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <div className="w-3 h-12 bg-gradient-to-b from-blue-600 to-teal-500 rounded-full mr-4"></div>
              <h2 className="text-3xl font-bold text-gray-800">What We Do</h2>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              We offer a range of easy-to-use financial tools:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {[
                { title: "EMI Calculator", desc: "Plan your loans confidently with accurate calculations" },
                { title: "Mutual Fund Comparison", desc: "Find investments that suit your goals" },
                { title: "FD & RD Comparisons", desc: "Make the most of your savings" },
                { title: "Income Tax Calculator", desc: "Understand and optimize your returns" },
                { title: "SWP Calculators", desc: "Plan systematic withdrawals effectively" },
                { title: "Changes Tracker", desc: "Stay updated on the latest rates and schemes" }
              ].map((tool, index) => (
                <div 
                  key={index} 
                  className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 h-full"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-teal-500 rounded-lg flex items-center justify-center text-white text-xl mb-4">
                    {index + 1}
                  </div>
                  <h3 className="font-bold text-xl text-gray-800 mb-2">{tool.title}</h3>
                  <p className="text-gray-600">{tool.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">
              Our platform acts as your one-stop financial utility hub, designed to simplify even the most complicated decisions.
            </p>
          </section>

          {/* Why We Do It */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <div className="w-3 h-12 bg-gradient-to-b from-blue-600 to-teal-500 rounded-full mr-4"></div>
              <h2 className="text-3xl font-bold text-gray-800">Why We Do It</h2>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">
              In today's fast-paced world, financial products and rates are constantly changing. We realized there's a need for a transparent, unbiased, and user-friendly platform to guide people through these choices. That's why we built <span className="font-bold text-blue-600">Financial Tools Hub</span>: to become your trusted financial partner, right from planning to execution.
            </p>
          </section>

          {/* Our Values */}
          <section>
            <div className="flex items-center mb-6">
              <div className="w-3 h-12 bg-gradient-to-b from-blue-600 to-teal-500 rounded-full mr-4"></div>
              <h2 className="text-3xl font-bold text-gray-800">Our Values</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
  {
    title: "Transparency",
    desc: "We believe in clear, unbiased information",
    icon: <Shield className="text-blue-600" />,
  },
  {
    title: "Trust",
    desc: "Your data and financial choices are safe with us",
    icon: <Heart className="text-blue-600" />,
  },
  {
    title: "Simplicity",
    desc: "Finance shouldn't be complicated. We make it easy",
    icon: <Sparkles className="text-blue-600" />,
  },
  {
    title: "Continuous Improvement",
    desc: "We're always learning and evolving to serve you better",
    icon: <TrendingUp className="text-blue-600" />,
  }
].map((value, index) => (
  <div
    key={index}
    className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-xl p-6 border border-blue-200 hover:shadow-md transition-shadow"
  >
    <div className="text-3xl mb-3">{value.icon}</div>
    <h3 className="font-bold text-xl text-gray-800 mb-2">{value.title}</h3>
    <p className="text-gray-700">{value.desc}</p>
  </div>
))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}