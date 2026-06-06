'use client';

import React, { useState, useEffect } from 'react';

interface GratuityResult {
  gratuityAmount: number;
  taxExemptAmount: number;
  taxableAmount: number;
  totalYears: number;
  monthlyGratuity: number;
}

export default function GratuityCalculator() {
  const [basicSalary, setBasicSalary] = useState<string>('');
  const [dearnessAllowance, setDearnessAllowance] = useState<string>('');
  const [yearsOfService, setYearsOfService] = useState<string>('');
  const [monthsOfService, setMonthsOfService] = useState<string>('0');
  const [employeeType, setEmployeeType] = useState<'government' | 'private'>('private');
  const [isActCovered, setIsActCovered] = useState<boolean>(true);

  const [result, setResult] = useState<GratuityResult>({
    gratuityAmount: 0,
    taxExemptAmount: 0,
    taxableAmount: 0,
    totalYears: 0,
    monthlyGratuity: 0
  });

  const [eligibilityMessage, setEligibilityMessage] = useState<string>('');

  useEffect(() => {
    calculateGratuity();
  }, [basicSalary, dearnessAllowance, yearsOfService, monthsOfService, employeeType, isActCovered]);

  const calculateGratuity = () => {
    const basic = parseFloat(basicSalary) || 0;
    const da = parseFloat(dearnessAllowance) || 0;
    const years = parseFloat(yearsOfService) || 0;
    const months = parseFloat(monthsOfService) || 0;

    if (!basic || !years) {
      setResult({
        gratuityAmount: 0,
        taxExemptAmount: 0,
        taxableAmount: 0,
        totalYears: 0,
        monthlyGratuity: 0
      });
      setEligibilityMessage('');
      return;
    }

    const totalYears = years + (months / 12);
    const lastDrawnSalary = basic + da;

    // Check eligibility
    if (totalYears < 5) {
      setEligibilityMessage('You need to complete at least 5 years of service to be eligible for gratuity (except in case of death or disability).');
      setResult({
        gratuityAmount: 0,
        taxExemptAmount: 0,
        taxableAmount: 0,
        totalYears: totalYears,
        monthlyGratuity: 0
      });
      return;
    }

    setEligibilityMessage('You are eligible for gratuity payment!');

    // Calculate gratuity using formula: G = n * b * 15 / 26
    const gratuityAmount = Math.round((totalYears * lastDrawnSalary * 15) / 26);
    
    // Calculate monthly gratuity equivalent
    const monthlyGratuity = gratuityAmount / (totalYears * 12);

    // Calculate tax exemption
    let taxExemptAmount = 0;
    let taxableAmount = 0;

    if (employeeType === 'government') {
      // Government employees - fully exempt
      taxExemptAmount = gratuityAmount;
      taxableAmount = 0;
    } else {
      // Private sector employees
      if (isActCovered) {
        // Covered under Payment of Gratuity Act
        // Exempt amount is least of:
        // 1. Rs 20,00,000
        // 2. 15 days salary for each year of service
        // 3. Actual gratuity received

        const maxExemption = 2000000; // Rs 20 lakh
        const calculatedExemption = (15 * lastDrawnSalary * totalYears) / 26;
        const actualGratuity = gratuityAmount;

        taxExemptAmount = Math.min(maxExemption, calculatedExemption, actualGratuity);
        taxableAmount = Math.max(0, gratuityAmount - taxExemptAmount);
      } else {
        // Not covered under the Act
        const maxExemption = 1000000; // Rs 10 lakh
        taxExemptAmount = Math.min(maxExemption, gratuityAmount);
        taxableAmount = Math.max(0, gratuityAmount - taxExemptAmount);
      }
    }

    setResult({
      gratuityAmount,
      taxExemptAmount: Math.round(taxExemptAmount),
      taxableAmount: Math.round(taxableAmount),
      totalYears,
      monthlyGratuity: Math.round(monthlyGratuity)
    });
  };

  const handleNumberInput = (value: string, setter: React.Dispatch<React.SetStateAction<string>>) => {
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setter(value);
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat('en-IN').format(value);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
            Gratuity Calculator
          </h1>
          <p className="text-center text-gray-600 mb-8">
            Calculate your gratuity amount based on your salary and years of service
          </p>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Input Section */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Employee Type
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setEmployeeType('private')}
                    className={`py-2 px-4 rounded-lg font-medium transition-colors ${
                      employeeType === 'private'
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Private Sector
                  </button>
                  <button
                    onClick={() => setEmployeeType('government')}
                    className={`py-2 px-4 rounded-lg font-medium transition-colors ${
                      employeeType === 'government'
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Government
                  </button>
                </div>
              </div>

              {employeeType === 'private' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Covered under Payment of Gratuity Act?
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setIsActCovered(true)}
                      className={`py-2 px-4 rounded-lg font-medium transition-colors ${
                        isActCovered
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      Yes
                    </button>
                    <button
                      onClick={() => setIsActCovered(false)}
                      className={`py-2 px-4 rounded-lg font-medium transition-colors ${
                        !isActCovered
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      No
                    </button>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Last Drawn Basic Salary (₹/month)
                </label>
                <input
                  type="text"
                  value={basicSalary}
                  onChange={(e) => handleNumberInput(e.target.value, setBasicSalary)}
                  placeholder="Enter basic salary"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg text-gray-900 placeholder-gray-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Dearness Allowance (DA) (₹/month)
                </label>
                <input
                  type="text"
                  value={dearnessAllowance}
                  onChange={(e) => handleNumberInput(e.target.value, setDearnessAllowance)}
                  placeholder="Enter DA amount (0 if not applicable)"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg text-gray-900 placeholder-gray-500"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Years of Service
                  </label>
                  <input
                    type="text"
                    value={yearsOfService}
                    onChange={(e) => handleNumberInput(e.target.value, setYearsOfService)}
                    placeholder="Years"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg text-gray-900 placeholder-gray-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Months
                  </label>
                  <select
                    value={monthsOfService}
                    onChange={(e) => setMonthsOfService(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg text-gray-900"
                  >
                    {[...Array(12)].map((_, i) => (
                      <option key={i} value={i}>
                        {i} {i === 1 ? 'month' : 'months'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {eligibilityMessage && (
                <div className={`p-4 rounded-lg ${
                  result.gratuityAmount > 0 ? 'bg-green-50 border border-green-200' : 'bg-orange-50 border border-orange-200'
                }`}>
                  <p className={`text-sm font-medium ${
                    result.gratuityAmount > 0 ? 'text-green-800' : 'text-orange-800'
                  }`}>
                    {eligibilityMessage}
                  </p>
                </div>
              )}
            </div>

            {/* Results Section */}
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4">Gratuity Calculation Results</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-green-100">Total Service Period</span>
                    <span className="font-semibold text-lg">
                      {result.totalYears.toFixed(1)} years
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-green-100">Basic + DA</span>
                    <span className="font-semibold">
                      {formatCurrency((parseFloat(basicSalary) || 0) + (parseFloat(dearnessAllowance) || 0))}
                    </span>
                  </div>
                  <div className="border-t border-green-400 pt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-green-100">Total Gratuity Amount</span>
                      <span className="font-bold text-2xl">{formatCurrency(result.gratuityAmount)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tax Information */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h4 className="font-semibold text-gray-800 mb-4">Tax Implications</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Tax Exempt Amount</span>
                    <span className="font-semibold text-green-600">
                      {formatCurrency(result.taxExemptAmount)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Taxable Amount</span>
                    <span className={`font-semibold ${result.taxableAmount > 0 ? 'text-red-600' : 'text-green-600'}`}>
                      {formatCurrency(result.taxableAmount)}
                    </span>
                  </div>
                  {result.monthlyGratuity > 0 && (
                    <div className="flex justify-between items-center pt-2 border-t border-gray-200">
                      <span className="text-gray-600">Monthly Equivalent</span>
                      <span className="font-semibold text-gray-800">
                        {formatCurrency(result.monthlyGratuity)}/month
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Formula Display */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-semibold text-blue-800 mb-2">Calculation Formula</h4>
                <div className="text-sm text-blue-700">
                  <p className="mb-2"><strong>G = n × b × 15 / 26</strong></p>
                  <div className="space-y-1">
                    <p>• <strong>G:</strong> Gratuity Amount</p>
                    <p>• <strong>n:</strong> Number of years of service ({result.totalYears.toFixed(1)})</p>
                    <p>• <strong>b:</strong> Last drawn basic salary + DA ({formatCurrency((parseFloat(basicSalary) || 0) + (parseFloat(dearnessAllowance) || 0))})</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Information Section */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            About Gratuity
          </h2>
          <p className="text-gray-600 mb-6">
            Gratuity is a monetary benefit paid by employers to employees under the Payment of Gratuity Act, 1972. 
            It serves as a token of appreciation for the services rendered by an employee to the organization.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Eligibility Criteria */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                Eligibility Criteria
              </h3>
              <div className="space-y-3">
                <div className="p-3 bg-white border border-gray-200 rounded-lg shadow-sm">
                  <div className="font-medium text-sm text-gray-800">Service Period</div>
                  <div className="text-xs text-gray-600 mt-1">
                    Minimum 5 years of continuous service (except death/disability)
                  </div>
                </div>
                <div className="p-3 bg-white border border-gray-200 rounded-lg shadow-sm">
                  <div className="font-medium text-sm text-gray-800">Company Coverage</div>
                  <div className="text-xs text-gray-600 mt-1">
                    Organizations with 10+ employees are covered under the Act
                  </div>
                </div>
                <div className="p-3 bg-white border border-gray-200 rounded-lg shadow-sm">
                  <div className="font-medium text-sm text-gray-800">Payment Timeline</div>
                  <div className="text-xs text-gray-600 mt-1">
                    Must be paid within 30 days of becoming due
                  </div>
                </div>
              </div>
            </div>

            {/* Tax Treatment */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                Tax Treatment
              </h3>
              <div className="space-y-3">
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="font-medium text-sm text-green-800">Government Employees</div>
                  <div className="text-xs text-green-600 mt-1">
                    Fully exempt from income tax
                  </div>
                </div>
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="font-medium text-sm text-blue-800">Private Sector (Covered)</div>
                  <div className="text-xs text-blue-600 mt-1">
                    Exempt up to Rs 20 lakh (minimum of actual/calculated/limit)
                  </div>
                </div>
                <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                  <div className="font-medium text-sm text-orange-800">Private Sector (Not Covered)</div>
                  <div className="text-xs text-orange-600 mt-1">
                    Exempt up to Rs 10 lakh
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Example Calculation */}
          <div className="mt-8 p-6 bg-gray-50 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Example Calculation</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-700 mb-3">
                  <strong>Example:</strong> An employee with 10 years of service, basic salary of ₹50,000 
                  and DA of ₹10,000 per month.
                </p>
                <div className="space-y-2 text-sm text-gray-800">
                  <div className="flex justify-between">
                    <span>Basic + DA:</span>
                    <span className="font-medium">₹60,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Service Period:</span>
                    <span className="font-medium">10 years</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Calculation:</span>
                    <span className="font-medium">10 × 60,000 × 15 ÷ 26</span>
                  </div>
                </div>
              </div>
              <div>
                <div className="space-y-2 text-sm text-gray-800">
                  <div className="flex justify-between">
                    <span>Gratuity Amount:</span>
                    <span className="font-medium text-green-600">₹3,46,154</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax Exempt:</span>
                    <span className="font-medium text-green-600">₹3,46,154</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Taxable Amount:</span>
                    <span className="font-medium text-green-600">₹0</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Monthly Equivalent:</span>
                    <span className="font-medium">₹2,884/month</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}