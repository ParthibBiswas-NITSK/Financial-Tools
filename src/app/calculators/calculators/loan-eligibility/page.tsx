"use client";
import { useState, useEffect, useMemo } from "react";
import { ChevronDown, ChevronUp, Calculator, CheckCircle, XCircle, AlertCircle } from "lucide-react";

type LoanEligibilityConfig = {
  loanType: string;
  icon: string;
  description: string;
  maxLoanToIncome: number;
  maxDebtToIncome: number;
  minCreditScore: number;
  maxAge: number;
  minIncome: number;
  maxLTV: number; // Loan to Value ratio for secured loans
  processingFeeRate: number;
  maxProcessingFee: number;
  requiredDocuments: string[];
  factors: {
    income: number;
    creditScore: number;
    existingDebts: number;
    employment: number;
    age: number;
  };
};

const eligibilityConfigs: Record<string, LoanEligibilityConfig> = {
  'personal': {
    loanType: 'Personal Loan',
    description: 'Check your personal loan eligibility based on income, credit score, and financial profile',
    maxLoanToIncome: 20, // 20x monthly income
    maxDebtToIncome: 50, // 50% of monthly income
    minCreditScore: 650,
    maxAge: 65,
    minIncome: 25000,
    maxLTV: 0, // Not applicable
    processingFeeRate: 2.0,
    maxProcessingFee: 25000,
    requiredDocuments: [
      'Salary slips (last 3 months)',
      'Bank statements (last 6 months)',
      'PAN card',
      'Aadhaar card',
      'Employment certificate',
      'Form 16 or IT returns'
    ],
    factors: {
      income: 35,
      creditScore: 30,
      existingDebts: 20,
      employment: 10,
      age: 5
    }
  },
  'car': {
    loanType: 'Car Loan',
    description: 'Determine your car loan eligibility with competitive rates and flexible terms',
    maxLoanToIncome: 60, // 60x monthly income
    maxDebtToIncome: 60, // 60% of monthly income
    minCreditScore: 600,
    maxAge: 70,
    minIncome: 20000,
    maxLTV: 90, // 90% of car value
    processingFeeRate: 1.5,
    maxProcessingFee: 20000,
    requiredDocuments: [
      'Salary slips (last 3 months)',
      'Bank statements (last 3 months)',
      'PAN card',
      'Aadhaar card',
      'Driving license',
      'Car quotation/proforma invoice',
      'Insurance documents'
    ],
    factors: {
      income: 30,
      creditScore: 25,
      existingDebts: 25,
      employment: 15,
      age: 5
    }
  },
  'education': {
    loanType: 'Education Loan',
    description: 'Assess your education loan eligibility for higher studies in India and abroad',
    maxLoanToIncome: 80, // 80x monthly income (higher due to future earning potential)
    maxDebtToIncome: 70, // 70% of monthly income (considering co-applicant)
    minCreditScore: 650, // Can be lower for students with co-applicant
    maxAge: 35, // Student age limit
    minIncome: 15000, // Lower minimum as parents/guardians can be co-applicants
    maxLTV: 100, // 100% of course fees for some cases
    processingFeeRate: 1.0,
    maxProcessingFee: 15000,
    requiredDocuments: [
      'Admission letter from institution',
      'Course fee structure',
      'Academic transcripts',
      'PAN card (student & co-applicant)',
      'Aadhaar card (student & co-applicant)',
      'Income proof of co-applicant',
      'Bank statements (last 6 months)',
      'Collateral documents (if applicable)',
      'Scholarship letter (if any)'
    ],
    factors: {
      income: 25, // Lower weightage as student may not have income
      creditScore: 20,
      existingDebts: 15,
      employment: 20, // Co-applicant employment
      age: 20 // Higher weightage for optimal student age
    }
  },
  'home': {
    loanType: 'Home Loan',
    description: 'Calculate your home loan eligibility for your dream property with best rates',
    maxLoanToIncome: 120, // 120x monthly income
    maxDebtToIncome: 65, // 65% of monthly income
    minCreditScore: 700,
    maxAge: 70,
    minIncome: 30000,
    maxLTV: 85, // 85% of property value
    processingFeeRate: 0.5,
    maxProcessingFee: 50000,
    requiredDocuments: [
      'Salary slips (last 6 months)',
      'Bank statements (last 12 months)',
      'PAN card',
      'Aadhaar card',
      'Property documents',
      'Sale agreement',
      'NOC from builder',
      'Property valuation report',
      'IT returns (last 2 years)'
    ],
    factors: {
      income: 40,
      creditScore: 25,
      existingDebts: 20,
      employment: 10,
      age: 5
    }
  }
};

function LoanEligibilityCalculator({
  config,
}: {
  config: LoanEligibilityConfig;
}) {
  // Basic Details
  const [monthlyIncome, setMonthlyIncome] = useState<number>(50000);
  const [age, setAge] = useState<number>(30);
  const [creditScore, setCreditScore] = useState<number>(750);
  const [existingEMIs, setExistingEMIs] = useState<number>(0);
  const [employmentType, setEmploymentType] = useState<string>('salaried');
  const [workExperience, setWorkExperience] = useState<number>(3);
  
  // Property/Asset Details (for secured loans)
  const [propertyValue, setPropertyValue] = useState<number>(5000000);
  const [downPayment, setDownPayment] = useState<number>(1000000);
  
  // Advanced Options
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);
  
  // Education-specific fields
  const [courseType, setCourseType] = useState<string>('domestic');
  const [courseFees, setCourseFees] = useState<number>(500000);
  const [parentIncome, setParentIncome] = useState<number>(75000);
  const [academicScore, setAcademicScore] = useState<number>(85);
  const [hasScholarship, setHasScholarship] = useState<boolean>(false);
  const [scholarshipAmount, setScholarshipAmount] = useState<number>(0);
  const [coApplicantIncome, setCoApplicantIncome] = useState<number>(0);
  const [otherIncome, setOtherIncome] = useState<number>(0);
  const [existingAssets, setExistingAssets] = useState<number>(0);
  
  const formatINR = (value: number): string => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatNumber = (value: number): string => {
    return new Intl.NumberFormat("en-IN").format(value);
  };

  // Calculate eligibility
  const eligibilityResult = useMemo(() => {
    const totalIncome = monthlyIncome + coApplicantIncome + otherIncome;
    
    // For education loans, consider parent/guardian income more heavily
    const effectiveIncome = config.loanType === 'Education Loan' 
      ? Math.max(totalIncome, parentIncome) + (totalIncome * 0.3) // Weight future earning potential
      : totalIncome;
    
    const maxLoanBasedOnIncome = effectiveIncome * config.maxLoanToIncome;
    const maxEMIBasedOnIncome = (effectiveIncome * config.maxDebtToIncome) / 100;
    const availableEMI = maxEMIBasedOnIncome - existingEMIs;
    
    // Calculate loan amount based on EMI (assuming 8.5% interest for 20 years for estimation)
    const interestRate = 8.5 / 1200;
    const tenure = config.loanType === 'Education Loan' ? 15 * 12 : 20 * 12; // Education loans typically 15 years
    const maxLoanBasedOnEMI = availableEMI > 0 
      ? (availableEMI * (Math.pow(1 + interestRate, tenure) - 1)) / (interestRate * Math.pow(1 + interestRate, tenure))
      : 0;
    
    // For secured loans, consider LTV
    let maxLoanBasedOnLTV = Infinity;
    if (config.maxLTV > 0) {
      if (config.loanType === 'Education Loan') {
        // Education loan based on course fees
        const netCourseFees = hasScholarship ? courseFees - scholarshipAmount : courseFees;
        maxLoanBasedOnLTV = (netCourseFees * config.maxLTV) / 100;
      } else {
        // Other secured loans
        maxLoanBasedOnLTV = (propertyValue - downPayment);
        const ltvLimit = (propertyValue * config.maxLTV) / 100;
        maxLoanBasedOnLTV = Math.min(maxLoanBasedOnLTV, ltvLimit);
      }
    }
    
    const eligibleAmount = Math.min(
      maxLoanBasedOnIncome,
      maxLoanBasedOnEMI,
      maxLoanBasedOnLTV
    );
    
    // Calculate eligibility score
    let score = 0;
    const factors = config.factors;
    
    // Income factor (adjusted for education loans)
    const incomeThreshold = config.loanType === 'Education Loan' ? parentIncome || effectiveIncome : effectiveIncome;
    if (incomeThreshold >= config.minIncome * 3) score += factors.income;
    else if (incomeThreshold >= config.minIncome * 2) score += factors.income * 0.8;
    else if (incomeThreshold >= config.minIncome) score += factors.income * 0.6;
    
    // Credit score factor (more lenient for education loans with co-applicant)
    const effectiveCreditScore = config.loanType === 'Education Loan' && coApplicantIncome > 0 
      ? Math.max(creditScore, 700) // Assume co-applicant has good credit
      : creditScore;
    
    if (effectiveCreditScore >= 800) score += factors.creditScore;
    else if (effectiveCreditScore >= 750) score += factors.creditScore * 0.9;
    else if (effectiveCreditScore >= 700) score += factors.creditScore * 0.8;
    else if (effectiveCreditScore >= config.minCreditScore) score += factors.creditScore * 0.6;
    
    // Debt factor
    const debtRatio = (existingEMIs / effectiveIncome) * 100;
    if (debtRatio <= 20) score += factors.existingDebts;
    else if (debtRatio <= 30) score += factors.existingDebts * 0.8;
    else if (debtRatio <= 40) score += factors.existingDebts * 0.6;
    else if (debtRatio <= 50) score += factors.existingDebts * 0.4;
    
    // Employment factor (consider co-applicant for education loans)
    const hasStableEmployment = (employmentType === 'salaried' && workExperience >= 2) ||
                               (employmentType === 'business' && workExperience >= 3) ||
                               (config.loanType === 'Education Loan' && coApplicantIncome > 0);
    
    if (hasStableEmployment) {
      if ((employmentType === 'salaried' && workExperience >= 3) || 
          (employmentType === 'business' && workExperience >= 5)) {
        score += factors.employment;
      } else {
        score += factors.employment * 0.8;
      }
    } else {
      score += factors.employment * 0.5;
    }
    
    // Age factor (different for education loans)
    if (config.loanType === 'Education Loan') {
      if (age >= 18 && age <= 25) score += factors.age;
      else if (age <= 30) score += factors.age * 0.8;
      else score += factors.age * 0.5;
    } else {
      if (age >= 25 && age <= 45) score += factors.age;
      else if (age < 25 || age > 55) score += factors.age * 0.5;
      else score += factors.age * 0.8;
    }
    
    // Additional factors for education loans
    if (config.loanType === 'Education Loan') {
      // Academic performance bonus
      if (academicScore >= 90) score += 5;
      else if (academicScore >= 80) score += 3;
      else if (academicScore >= 70) score += 1;
      
      // Course type bonus
      if (courseType === 'abroad') score += 3; // Abroad courses often have higher earning potential
      
      // Scholarship bonus (shows merit)
      if (hasScholarship) score += 2;
    }
    
    // Determine status
    let status: 'approved' | 'conditional' | 'rejected' = 'rejected';
    if (score >= 80 && eligibleAmount > 100000) status = 'approved';
    else if (score >= 60 && eligibleAmount > 50000) status = 'conditional';
    
    return {
      eligibleAmount: Math.max(0, eligibleAmount),
      maxEMI: availableEMI,
      score: Math.round(Math.min(score, 100)), // Cap at 100
      status,
      factors: {
        income: incomeThreshold >= config.minIncome,
        creditScore: effectiveCreditScore >= config.minCreditScore,
        age: age <= config.maxAge,
        debtRatio: debtRatio <= config.maxDebtToIncome,
        employment: hasStableEmployment
      },
      breakdown: {
        incomeBasedLimit: maxLoanBasedOnIncome,
        emiBasedLimit: maxLoanBasedOnEMI,
        ltvBasedLimit: config.maxLTV > 0 ? maxLoanBasedOnLTV : null,
        availableEMI,
        debtRatio,
        effectiveIncome
      }
    };
  }, [monthlyIncome, age, creditScore, existingEMIs, employmentType, workExperience, 
      coApplicantIncome, otherIncome, propertyValue, downPayment, config,
      courseType, courseFees, parentIncome, academicScore, hasScholarship, scholarshipAmount]);

  const renderSlider = (
    label: string,
    value: number,
    min: number,
    max: number,
    step: number,
    unit: string,
    onChange: (val: number) => void
  ) => (
    <div className="mb-6">
      <div className="flex justify-between mb-2">
        <label className="text-black font-medium">{label}</label>
        <div className="flex items-center">
          <input
            type="number"
            min={min}
            max={max}
            step={step}
            value={value || 0}
            onChange={(e) => {
              const newValue = Number(e.target.value);
              if (!isNaN(newValue)) {
                onChange(newValue);
              }
            }}
            className="w-24 border rounded p-1 text-sm text-black"
          />
          <span className="ml-1 text-black">{unit}</span>
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value || 0}
        onChange={(e) => {
          const newValue = Number(e.target.value);
          if (!isNaN(newValue)) {
            onChange(newValue);
          }
        }}
        className="w-full h-2 bg-gray-300 rounded-lg accent-blue-600 cursor-pointer"
      />
    </div>
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'text-green-600 bg-green-50 border-green-200';
      case 'conditional': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'rejected': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="w-5 h-5" />;
      case 'conditional': return <AlertCircle className="w-5 h-5" />;
      case 'rejected': return <XCircle className="w-5 h-5" />;
      default: return <Calculator className="w-5 h-5" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Input Section */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Eligibility Details</h2>
          
          {/* Basic Information */}
          <div className="space-y-4">
            {renderSlider("Monthly Income", monthlyIncome, config.minIncome, 500000, 5000, "₹", setMonthlyIncome)}
            {renderSlider("Age", age, 21, 65, 1, "years", setAge)}
            {renderSlider("Credit Score", creditScore, 300, 900, 10, "", setCreditScore)}
            {renderSlider("Existing EMIs", existingEMIs, 0, 100000, 1000, "₹", setExistingEMIs)}
            {renderSlider("Work Experience", workExperience, 0, 30, 0.5, "years", setWorkExperience)}
            
            {/* Employment Type */}
            <div className="mb-6">
              <label className="text-black font-medium mb-2 block">Employment Type</label>
              <div className="flex gap-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="salaried"
                    checked={employmentType === 'salaried'}
                    onChange={(e) => setEmploymentType(e.target.value)}
                    className="mr-2"
                  />
                  <span className="text-black">Salaried</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="business"
                    checked={employmentType === 'business'}
                    onChange={(e) => setEmploymentType(e.target.value)}
                    className="mr-2"
                  />
                  <span className="text-black">Business/Self-employed</span>
                </label>
              </div>
            </div>

            {/* Property/Asset Details for secured loans */}
            {config.maxLTV > 0 && config.loanType !== 'Education Loan' && (
              <div className="border-t pt-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  {config.loanType === 'Home Loan' ? 'Property Details' : 'Asset Details'}
                </h3>
                {renderSlider(
                  config.loanType === 'Home Loan' ? "Property Value" : "Asset Value", 
                  propertyValue, 1000000, 50000000, 100000, "₹", setPropertyValue
                )}
                {renderSlider("Down Payment", downPayment, 100000, propertyValue * 0.5, 50000, "₹", setDownPayment)}
              </div>
            )}

            {/* Education Loan Specific Fields */}
            {config.loanType === 'Education Loan' && (
              <div className="border-t pt-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Education Details</h3>
                
                {/* Course Type */}
                <div className="mb-6">
                  <label className="text-black font-medium mb-2 block">Course Type</label>
                  <div className="flex gap-4">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        value="domestic"
                        checked={courseType === 'domestic'}
                        onChange={(e) => setCourseType(e.target.value)}
                        className="mr-2"
                      />
                      <span className="text-black">Domestic (India)</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        value="abroad"
                        checked={courseType === 'abroad'}
                        onChange={(e) => setCourseType(e.target.value)}
                        className="mr-2"
                      />
                      <span className="text-black">Abroad</span>
                    </label>
                  </div>
                </div>

                {renderSlider("Course Fees", courseFees, 100000, 5000000, 50000, "₹", setCourseFees)}
                {renderSlider("Parent/Guardian Income", parentIncome, 0, 300000, 5000, "₹", setParentIncome)}
                {renderSlider("Academic Score", academicScore, 50, 100, 1, "%", setAcademicScore)}
                
                {/* Scholarship */}
                <div className="mb-6">
                  <div className="flex items-center gap-4 mb-2">
                    <label className="text-black font-medium">Scholarship</label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={hasScholarship}
                        onChange={(e) => setHasScholarship(e.target.checked)}
                        className="mr-2"
                      />
                      <span className="text-black text-sm">I have a scholarship</span>
                    </label>
                  </div>
                  {hasScholarship && (
                    <div className="mt-2">
                      {renderSlider("Scholarship Amount", scholarshipAmount, 10000, courseFees * 0.8, 10000, "₹", setScholarshipAmount)}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Advanced Options */}
            <div className="border-t pt-4">
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium mb-4"
              >
                <Calculator className="w-4 h-4" />
                Advanced Options
                {showAdvanced ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              
              {showAdvanced && (
                <div className="space-y-4 bg-gray-50 p-4 rounded-lg">
                  {renderSlider("Co-applicant Income", coApplicantIncome, 0, 200000, 5000, "₹", setCoApplicantIncome)}
                  {renderSlider("Other Income", otherIncome, 0, 100000, 2000, "₹", setOtherIncome)}
                  {renderSlider("Existing Assets Value", existingAssets, 0, 10000000, 100000, "₹", setExistingAssets)}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="space-y-6">
          {/* Eligibility Status */}
          <div className={`p-6 rounded-xl border-2 ${getStatusColor(eligibilityResult.status)}`}>
            <div className="flex items-center gap-3 mb-4">
              {getStatusIcon(eligibilityResult.status)}
              <h2 className="text-xl font-bold">
                {eligibilityResult.status === 'approved' && 'Congratulations!'}
                {eligibilityResult.status === 'conditional' && 'Conditional Approval'}
                {eligibilityResult.status === 'rejected' && 'Not Eligible'}
              </h2>
            </div>
            
            <div className="space-y-3">
              <div>
                <p className="text-sm opacity-75">Eligible Loan Amount</p>
                <p className="text-2xl font-bold">{formatINR(eligibilityResult.eligibleAmount)}</p>
              </div>
              
              <div>
                <p className="text-sm opacity-75">Maximum EMI</p>
                <p className="text-lg font-semibold">{formatINR(eligibilityResult.maxEMI)}</p>
              </div>
              
              <div>
                <p className="text-sm opacity-75">Eligibility Score</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-current h-2 rounded-full transition-all duration-500"
                      style={{ width: `${eligibilityResult.score}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium">{eligibilityResult.score}/100</span>
                </div>
              </div>
            </div>
          </div>

          {/* Eligibility Factors */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Eligibility Factors</h3>
            <div className="space-y-3">
              {Object.entries(eligibilityResult.factors).map(([factor, met]) => (
                <div key={factor} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 capitalize">
                    {factor.replace(/([A-Z])/g, ' $1').trim()}
                  </span>
                  {met ? (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  ) : (
                    <XCircle className="w-4 h-4 text-red-500" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Breakdown */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Calculation Breakdown</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Income-based limit:</span>
                <span className="text-gray-600 font-medium">{formatINR(eligibilityResult.breakdown.incomeBasedLimit)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">EMI-based limit:</span>
                <span className="text-gray-600 font-medium">{formatINR(eligibilityResult.breakdown.emiBasedLimit)}</span>
              </div>
              {eligibilityResult.breakdown.ltvBasedLimit && (
                <div className="flex justify-between">
                  <span className="text-gray-600">LTV-based limit:</span>
                  <span className="text-gray-600 font-medium">{formatINR(eligibilityResult.breakdown.ltvBasedLimit)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-gray-600">Effective Income:</span>
                <span className="text-gray-600 font-medium">{formatINR(eligibilityResult.breakdown.effectiveIncome)}</span>
              </div>
              <div className="flex justify-between border-t pt-2">
                <span className="text-gray-600">Available EMI:</span>
                <span className="text-gray-600 font-medium">{formatINR(eligibilityResult.breakdown.availableEMI)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Debt-to-Income ratio:</span>
                <span className="text-gray-600 font-medium">{eligibilityResult.breakdown.debtRatio.toFixed(1)}%</span>
              </div>
            </div>
          </div>

          {/* Required Documents */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Required Documents</h3>
            <ul className="space-y-2 text-sm">
              {config.requiredDocuments.map((doc, index) => (
                <li key={index} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full" />
                  <span className="text-gray-600">{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoanEligibilityPage() {
  const [activeTab, setActiveTab] = useState<string>('education');
  const currentConfig = eligibilityConfigs[activeTab];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white pt-12 pb-16 px-4 md:px-8 lg:px-16 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full"></div>
          <div className="absolute bottom-10 right-20 w-40 h-40 bg-white rounded-full"></div>
          <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-white rounded-full"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              {currentConfig.loanType} Eligibility Calculator
            </h1>
            <p className="text-xl md:text-2xl mb-12 text-blue-100">
              {currentConfig.description}
            </p>
          </div>
        </div>
      </header>

      <main className="relative -mt-8 z-10">
        {/* Loan Type Tabs */}
        <div className="max-w-7xl mx-auto px-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-2">
            <div className="flex flex-wrap gap-2">
              {Object.entries(eligibilityConfigs).map(([key, config]) => {
                const isActive = activeTab === key;
                return (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-200 ${
                      isActive
                        ? 'bg-gradient-to-r from-teal-600 to-blue-600 text-white shadow-md'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <span className="text-xl">{config.icon}</span>
                    <span>{config.loanType}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <LoanEligibilityCalculator config={currentConfig} />
      </main>
      
      
    </div>
  );
}