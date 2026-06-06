"use client";

export default function PrivacyPolicy() {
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
            Privacy Policy
          </h1>
          <p className="text-lg md:text-xl text-teal-100 max-w-3xl mx-auto">
            How we collect, use, and protect your personal information
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-4 md:p-6">
        {/* Main Content */}
        <div className="space-y-6">
          {/* Introduction */}
          <section className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
            <div className="bg-gradient-to-r from-teal-400 to-blue-600 text-white p-6">
              <h2 className="text-2xl font-bold">Introduction</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-700 leading-relaxed">
                Welcome to Financial Tools. We value your privacy and are committed to protecting your personal data. 
                This Privacy Policy explains how we collect, use, and safeguard your information when you use our 
                financial utility services, including calculators, comparison tools, and trackers.
              </p>
            </div>
          </section>

          {/* Information We Collect */}
          <section className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
            <div className="bg-gradient-to-r from-teal-400 to-blue-600 text-white p-6">
              <h2 className="text-2xl font-bold">Information We Collect</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-700 mb-6">
                We may collect information about you in a variety of ways, including:
              </p>
              
              <div className="grid md:grid-cols-3 gap-6">
                {/* Personal Data */}
                <div className="bg-blue-50 rounded-lg p-5 border-l-4 border-blue-500">
                  <h3 className="font-bold text-blue-800 text-lg mb-3">Personal Data</h3>
                  <p className="text-gray-700 text-sm">
                    Personally identifiable information, such as your name, shipping address, email address, 
                    and telephone number, that you voluntarily give to us.
                  </p>
                </div>
                
                {/* Derivative Data */}
                <div className="bg-teal-50 rounded-lg p-5 border-l-4 border-teal-500">
                  <h3 className="font-bold text-teal-800 text-lg mb-3">Derivative Data</h3>
                  <p className="text-gray-700 text-sm">
                    Information our servers automatically collect when you access the site, such as your IP address, 
                    browser type, operating system, and pages viewed.
                  </p>
                </div>
                
                {/* Financial Data */}
                <div className="bg-indigo-50 rounded-lg p-5 border-l-4 border-indigo-500">
                  <h3 className="font-bold text-indigo-800 text-lg mb-3">Financial Data</h3>
                  <p className="text-gray-700 text-sm">
                    Financial information, such as data related to your payment method that we may collect when 
                    you purchase or request information about our services.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Use of Your Information */}
          <section className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
            <div className="bg-gradient-to-r from-teal-400 to-blue-600 text-white p-6">
              <h2 className="text-2xl font-bold">How We Use Your Information</h2>
            </div>
            <div className="p-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white">✓</div>
                  <div>
                    <h3 className="font-bold text-blue-800">Provide and improve our services</h3>
                    <p className="text-gray-700 text-sm">(calculators, comparisons, etc.)</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-4 bg-teal-50 rounded-lg">
                  <div className="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center text-white">✓</div>
                  <div>
                    <h3 className="font-bold text-teal-800">Personalize your user experience</h3>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-4 bg-indigo-50 rounded-lg">
                  <div className="w-6 h-6 bg-indigo-500 rounded-full flex items-center justify-center text-white">✓</div>
                  <div>
                    <h3 className="font-bold text-indigo-800">Communicate with you</h3>
                    <p className="text-gray-700 text-sm">(updates or support)</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-4 bg-purple-50 rounded-lg">
                  <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-white">✓</div>
                  <div>
                    <h3 className="font-bold text-purple-800">Analyze usage trends</h3>
                    <p className="text-gray-700 text-sm">to improve functionality</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Disclosure of Information */}
          <section className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
            <div className="bg-gradient-to-r from-teal-400 to-blue-600 text-white p-6">
              <h2 className="text-2xl font-bold">Disclosure of Your Information</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-700 mb-6">
                We may share information we have collected about you in certain situations:
              </p>
              
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-blue-50 to-teal-50 rounded-lg p-6 border-l-4 border-blue-500">
                  <h3 className="font-bold text-blue-800 text-lg mb-2">By Law or to Protect Rights</h3>
                  <p className="text-gray-700">
                    If we believe the release of information about you is necessary to respond to legal process, 
                    to investigate or remedy potential violations of our policies, or to protect the rights, 
                    property, and safety of others.
                  </p>
                </div>
                
                <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-lg p-6 border-l-4 border-teal-500">
                  <h3 className="font-bold text-teal-800 text-lg mb-2">Third-Party Service Providers</h3>
                  <p className="text-gray-700">
                    We may share your information with third parties that perform services for us or on our behalf, 
                    including payment processing, data analysis, email delivery, hosting services, customer service, 
                    and marketing assistance.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Security */}
          <section className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
            <div className="bg-gradient-to-r from-teal-400 to-blue-600 text-white p-6">
              <h2 className="text-2xl font-bold">Security of Your Information</h2>
            </div>
            <div className="p-6">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
                <p className="text-gray-700">
                  We use administrative, technical, and physical security measures to help protect your personal information. 
                  While we have taken reasonable steps to secure the personal information you provide to us, please be aware 
                  that <span className="font-semibold text-blue-700">no method of transmission over the Internet or method of 
                  electronic storage is 100% secure</span>, and we cannot guarantee its absolute security.
                </p>
              </div>
            </div>
          </section>

          {/* Policy for Children */}
          <section className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
            <div className="bg-gradient-to-r from-teal-400 to-blue-600 text-white p-6">
              <h2 className="text-2xl font-bold">Policy for Children</h2>
            </div>
            <div className="p-6">
              <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-lg p-6 border border-teal-200">
                <p className="text-gray-700">
                  We do not knowingly solicit information from or market to children under the age of 13. 
                  If we learn that we have collected personal information from a child under age 13 without 
                  verification of parental consent, we will delete that information as quickly as possible.
                </p>
              </div>
            </div>
          </section>

          {/* Effective Date */}
          <section className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
            <div className="bg-gradient-to-r from-teal-400 to-blue-600 text-white p-6">
              <h2 className="text-2xl font-bold">Effective Date</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-700">
                This Privacy Policy is effective as of [Insert Date] and will remain in effect except with respect to any 
                changes in its provisions in the future, which will be in effect immediately after being posted on this page.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}