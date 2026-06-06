"use client";

export default function TermsConditionsPage() {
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
            Terms & Conditions
          </h1>
          <p className="text-lg md:text-xl text-teal-100 max-w-3xl mx-auto">
            Understand the terms that govern your use of our platform
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-4 md:p-6">
        {/* Main Content */}
        <div className="bg-white rounded-xl shadow-lg p-8 md:p-10 border border-blue-100">
          {/* Introduction */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <div className="w-3 h-12 bg-gradient-to-b from-blue-600 to-teal-500 rounded-full mr-4"></div>
              <h2 className="text-3xl font-bold text-gray-800">Introduction</h2>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">
              By accessing or using Financial Tools Hub, you agree to comply with and be bound by the following terms and conditions. Please read them carefully before using our services.
            </p>
          </section>

          {/* Acceptance of Terms */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <div className="w-3 h-12 bg-gradient-to-b from-blue-600 to-teal-500 rounded-full mr-4"></div>
              <h2 className="text-3xl font-bold text-gray-800">Acceptance of Terms</h2>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">
              Your access to and use of the site is conditioned on your acceptance of and compliance with these terms. If you disagree with any part of the terms, then you may not access the service.
            </p>
          </section>

          {/* User Responsibilities */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <div className="w-3 h-12 bg-gradient-to-b from-blue-600 to-teal-500 rounded-full mr-4"></div>
              <h2 className="text-3xl font-bold text-gray-800">User Responsibilities</h2>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">
              You agree to use our tools responsibly and not misuse any information or services provided. You are solely responsible for the accuracy of the data you enter and the decisions you make based on our tools and content.
            </p>
          </section>

          {/* Intellectual Property */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <div className="w-3 h-12 bg-gradient-to-b from-blue-600 to-teal-500 rounded-full mr-4"></div>
              <h2 className="text-3xl font-bold text-gray-800">Intellectual Property</h2>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">
              All content on this website, including text, graphics, logos, and software, is the property of Financial Tools Hub or its content suppliers and protected by international copyright laws.
            </p>
          </section>

          {/* Limitation of Liability */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <div className="w-3 h-12 bg-gradient-to-b from-blue-600 to-teal-500 rounded-full mr-4"></div>
              <h2 className="text-3xl font-bold text-gray-800">Limitation of Liability</h2>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">
              We shall not be held liable for any direct, indirect, incidental, or consequential damages resulting from your use of or inability to use our tools and services.
            </p>
          </section>

          {/* Changes to Terms */}
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <div className="w-3 h-12 bg-gradient-to-b from-blue-600 to-teal-500 rounded-full mr-4"></div>
              <h2 className="text-3xl font-bold text-gray-800">Changes to Terms</h2>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">
              We reserve the right to update or modify these terms at any time without prior notice. Your continued use of the website following any changes constitutes acceptance of those changes.
            </p>
          </section>

          {/* Governing Law */}
          <section>
            <div className="flex items-center mb-6">
              <div className="w-3 h-12 bg-gradient-to-b from-blue-600 to-teal-500 rounded-full mr-4"></div>
              <h2 className="text-3xl font-bold text-gray-800">Governing Law</h2>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">
              These terms shall be governed and construed in accordance with the laws of India, without regard to its conflict of law provisions.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
