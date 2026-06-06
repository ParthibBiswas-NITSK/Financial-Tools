'use client';

import React, { useEffect, useState } from 'react';
import {
    Building, PiggyBank, Banknote, HandCoins,
    CalendarDays, ShieldCheck, Percent, TrendingUp, Info,
    ChevronDown, ChevronUp, Users, FileText, CheckCircle,
    AlertCircle, Search, Clock, Repeat, Coins, Scale, XCircle, History, HelpCircle
} from 'lucide-react';

// --- Constants (Unchanged) ---
const RD_TYPES = [
    {
        id: 'standard',
        name: 'Standard Recurring Deposit',
        icon: Repeat,
        description: 'Regular deposits of fixed amount at monthly intervals with fixed interest rates.',
        details: 'Standard RDs offer guaranteed returns and are suitable for disciplined savings with fixed monthly commitments.'
    },
    {
        id: 'flexible',
        name: 'Flexible RD',
        icon: HandCoins,
        description: 'Allows varying deposit amounts each month within specified limits.',
        details: 'Offers more flexibility than standard RDs but may have different interest rate structures.'
    },
    {
        id: 'senior',
        name: 'Senior Citizen RD',
        icon: ShieldCheck,
        description: 'For individuals aged 60+ with additional 0.50% interest benefit.',
        details: 'Special RDs designed for senior citizens with higher interest rates than regular RDs.'
    },
    {
        id: 'tax-saving',
        name: 'Tax-Saving RD',
        icon: Percent,
        description: '5-year lock-in period with tax benefits under Section 80C.',
        details: 'Principal amount qualifies for tax deduction up to ₹1.5 lakh, but interest is taxable.'
    }
];

const BENEFITS = [
    {
        icon: CheckCircle,
        title: 'Disciplined Savings',
        description: 'Helps cultivate regular savings habit with fixed monthly deposits.'
    },
    {
        icon: Coins,
        title: 'Fixed Returns',
        description: 'Interest rates remain constant throughout the tenure.'
    },
    {
        icon: ShieldCheck,
        title: 'Low Risk',
        description: 'Capital protected investment with guaranteed returns.'
    },
    {
        icon: Clock,
        title: 'Short Tenure Options',
        description: 'Available for periods as short as 6 months unlike FDs.'
    }
];

const FEATURES = [
    {
        icon: PiggyBank,
        title: 'Low Minimum Investment',
        description: 'Start with as low as ₹100 per month in most banks.'
    },
    {
        icon: CalendarDays,
        title: 'Flexible Tenures',
        description: 'Choose tenure from 6 months to 10 years.'
    },
    {
        icon: Banknote,
        title: 'Loan Facility',
        description: 'Avail loans against your RD balance.'
    },
    {
        icon: AlertCircle,
        title: 'Premature Closure',
        description: 'Early withdrawal allowed with penalty charges.'
    }
];

const FAQS = [
    {
        q: 'What is the difference between RD and FD?',
        a: 'FD requires lump sum deposit while RD involves regular monthly deposits. RDs are better for those who want to save small amounts monthly.'
    },
    {
        q: 'Is RD interest compounded quarterly?',
        a: 'Yes, most banks compound RD interest quarterly which gives better returns than simple interest.'
    },
    {
        q: 'Can I change the RD amount after starting?',
        a: 'In standard RDs, the amount is fixed. Some banks offer flexible RDs where you can vary the deposit amount.'
    },
    {
        q: 'Is TDS applicable on RD interest?',
        a: 'Yes, TDS at 10% is deducted if interest exceeds ₹40,000 (₹50,000 for senior citizens) in a financial year.'
    }
];

// Helper to format date strings
const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
};

// Helper to format tenure in months to a readable string
const formatMonthsToYearsMonths = (months) => {
    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;
    if (years > 0 && remainingMonths > 0) return `${years}Y ${remainingMonths}M`;
    if (years > 0) return `${years} Year${years > 1 ? 's' : ''}`;
    return `${remainingMonths} Month${remainingMonths > 1 ? 's' : ''}`;
};


// --- Header Component (Unchanged) ---
const Header = () => (
    <header className="bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white pt-28 pb-16 px-4 md:px-8 lg:px-16 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full"></div>
            <div className="absolute bottom-10 right-20 w-40 h-40 bg-white rounded-full"></div>
            <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-white rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight">
                Recurring Deposit Guide
            </h1>
            <p className="text-lg md:text-xl text-teal-100 max-w-3xl mx-auto">
                Everything you need to know about RDs - current interest rates, types, benefits and features
            </p>
        </div>
    </header>
);

// --- HistoricalDataModal Component (Unchanged logic, verified image display) ---
const HistoricalDataModal = ({ bank, onClose }) => {
    if (!bank) return null;

    const allHistoricalRates = bank.tenures.flatMap(tenure =>
        tenure.historical_rates.map(hr => ({
            ...hr,
            parent_tenure_in_months: tenure.tenure_in_months
        }))
    );

    allHistoricalRates.sort((a, b) => new Date(b.effective_from) - new Date(a.effective_from));

    return (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl p-6 relative flex flex-col" style={{ maxHeight: '90vh' }}>
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition-colors"
                    aria-label="Close history"
                >
                    <XCircle className="w-7 h-7" />
                </button>
                <div className="flex items-center mb-4 pb-4 border-b">
                    {bank.bank_logo_url && <img src={bank.bank_logo_url} alt={`${bank.bank_name} logo`} className="h-10 mr-4" onError={(e) => e.target.style.display='none'} />}
                    <h2 className="text-2xl font-bold text-gray-800">Rate History for {bank.bank_name}</h2>
                </div>

                <div className="overflow-y-auto">
                    {allHistoricalRates.length > 0 ? (
                        <table className="w-full text-sm">
                            <thead className="sticky top-0 bg-gray-100">
                                <tr>
                                    <th className="px-4 py-2 text-left font-semibold text-gray-600">Effective Date</th>
                                    <th className="px-4 py-2 text-left font-semibold text-gray-600">Tenure</th>
                                    <th className="px-4 py-2 text-center font-semibold text-gray-600">General Rate</th>
                                    <th className="px-4 py-2 text-center font-semibold text-gray-600">Senior Rate</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {allHistoricalRates.map((rate, index) => (
                                    <tr key={index} className="hover:bg-gray-50">
                                        <td className="px-4 py-2 text-gray-700">{formatDate(rate.effective_from)}</td>
                                        <td className="px-4 py-2 text-gray-700">{formatMonthsToYearsMonths(rate.parent_tenure_in_months)}</td>
                                        <td className="px-4 py-2 text-center text-gray-800 font-medium">{rate.interest_rate_general.toFixed(2)}%</td>
                                        <td className="px-4 py-2 text-center text-gray-800 font-medium">{rate.interest_rate_senior.toFixed(2)}%</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <div className="text-center py-10 text-gray-500">
                            <Info className="mx-auto w-8 h-8 mb-2" />
                            No historical rate data available for this bank.
                        </div>
                    )}
                </div>

                <div className="mt-6 text-center text-xs text-gray-500 pt-4 border-t">
                    <p>Historical data is for reference only and subject to change.</p>
                </div>
            </div>
        </div>
    );
};

// --- *** MODIFIED BankComparisonModal Component *** ---
const BankComparisonModal = ({ banks, onClose }) => {
    if (banks.length === 0) return null;

    banks.forEach(bank => {
        const tenures = bank.tenures || [];
        bank.max_general_rate = tenures.length > 0 ? Math.max(...tenures.map(t => t.interest_rate_general)) : 0;
        bank.max_senior_rate = tenures.length > 0 ? Math.max(...tenures.map(t => t.interest_rate_senior)) : 0;
    });

    const getBankTypeLabel = (type) => {
        switch (type) {
            case 'public_sector': return 'Public Sector';
            case 'private_sector': return 'Private Sector';
            case 'small_finance_bank': return 'Small Finance Bank';
            default: return 'Other';
        }
    };

    const featuresToCompare = [
        { label: 'Bank Name', key: 'bank_name', type: 'string' },
        { label: 'Bank Type', key: 'bank_type', type: 'string' }, // New line for bank type
        { label: 'Min. Monthly Deposit', key: 'min_monthly_deposit', type: 'currency' },
        { label: 'Highest General Rate', key: 'max_general_rate', type: 'percentage' },
        { label: 'Highest Senior Rate', key: 'max_senior_rate', type: 'percentage' },
        { label: 'Verified', key: 'is_verified', type: 'boolean' }
    ];

    return (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-4xl p-6 relative">
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 transition-colors"
                    aria-label="Close comparison"
                >
                    <XCircle className="w-6 h-6" />
                </button>
                <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-6 text-center">Bank Comparison</h2>

                <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-gray-100">
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Feature</th>
                                {banks.map((bank, index) => (
                                    <th key={index} className="px-4 py-3 text-center text-sm font-semibold text-gray-700">
                                        {bank.bank_logo_url && <img src={bank.bank_logo_url} alt={`${bank.bank_name} logo`} className="h-8 mx-auto mb-2" onError={(e) => e.target.style.display='none'} />}
                                        {bank.bank_name}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {featuresToCompare.map((feature, fIndex) => (
                                <tr key={fIndex} className="border-b border-gray-100 last:border-b-0">
                                    <td className="px-4 py-3 font-medium text-gray-700 text-sm">{feature.label}</td>
                                    {banks.map((bank, bIndex) => {
                                        let value = bank[feature.key];
                                        if (feature.key === 'bank_type') {
                                            value = getBankTypeLabel(value);
                                        } else if (feature.type === 'currency') {
                                            value = value !== undefined && value !== null ? `₹${value.toLocaleString('en-IN')}` : 'N/A';
                                        } else if (feature.type === 'percentage') {
                                            value = value !== undefined && value !== null ? `${value.toFixed(2)}%` : 'N/A';
                                        } else if (feature.type === 'boolean') {
                                            value = value ? 'Yes' : 'No';
                                        } else if (value === null || value === undefined || value === '') {
                                            value = 'N/A';
                                        }
                                        return (
                                            <td key={`${fIndex}-${bIndex}`} className="px-4 py-3 text-center text-gray-800 text-sm">
                                                {value}
                                            </td>
                                        );
                                    })}
                                </tr>
                            ))}
                            <tr className="border-b border-gray-100 last:border-b-0 bg-gray-50">
                                <td className="px-4 py-3 font-medium text-gray-700 text-sm">All Tenure Rates</td>
                                {banks.map((bank, bIndex) => (
                                    <td key={`tenure-details-${bIndex}`} className="px-4 py-3 text-center text-gray-800 text-sm">
                                        {bank.tenures && bank.tenures.length > 0 ? (
                                            <ul className="list-disc list-inside text-left mx-auto max-w-xs space-y-1">
                                                {bank.tenures
                                                    .sort((a, b) => a.tenure_in_months - b.tenure_in_months)
                                                    .map((t, tIndex) => (
                                                        <li key={tIndex}>
                                                            {formatMonthsToYearsMonths(t.tenure_in_months)}: Gen {t.interest_rate_general.toFixed(2)}% / Sen {t.interest_rate_senior.toFixed(2)}%
                                                        </li>
                                                    ))}
                                            </ul>
                                        ) : 'No specific tenures available'}
                                    </td>
                                ))}
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div className="mt-6 text-center text-xs text-gray-600">
                    <p>Comparison details are based on available data. Rates are indicative and subject to change.</p>
                </div>
            </div>
        </div>
    );
};

// --- *** MODIFIED InterestRatesTable COMPONENT *** ---
const TENURE_COLUMNS = [
    { label: '7-45 Days', minMonths: 0.23, maxMonths: 1.5 },
    { label: '46-179 Days', minMonths: 1.51, maxMonths: 5.99 },
    { label: '180-210 Days', minMonths: 6, maxMonths: 7 },
    { label: '1 Year', minMonths: 12, maxMonths: 12 },
    { label: '2 Years', minMonths: 24, maxMonths: 24 },
    { label: '5 Years', minMonths: 60, maxMonths: 60 },
];

const getRateForTenure = (tenures, minMonths, maxMonths) => {
    if (!tenures) return null;
    const tenure = tenures.find(t => t.tenure_in_months >= minMonths && t.tenure_in_months <= maxMonths);
    return tenure ? { general: tenure.interest_rate_general, senior: tenure.interest_rate_senior } : null;
};

const getSpecialRate = (tenures) => {
    if (!tenures) return null;
    const specialTenure = tenures.find(t => {
        if (t.is_special_rate) return true;
        const isStandard = TENURE_COLUMNS.some(col => t.tenure_in_months === col.minMonths && t.tenure_in_months === col.maxMonths);
        return !isStandard;
    });
    return specialTenure ? { general: specialTenure.interest_rate_general, senior: specialTenure.interest_rate_senior, months: specialTenure.tenure_in_months } : null;
};

const BANK_TYPE_FILTERS = [
    { id: 'all', name: 'All Banks', icon: Users },
    { id: 'public_sector', name: 'Public Sector', icon: Building },
    { id: 'private_sector', name: 'Private Sector', icon: Banknote },
    { id: 'small_finance_bank', name: 'Small Finance', icon: HandCoins }
];

const InterestRatesTable = () => {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [bankData, setBankData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedBanksForComparison, setSelectedBanksForComparison] = useState([]);
    const [showComparisonModal, setShowComparisonModal] = useState(false);
    const [historicalBank, setHistoricalBank] = useState(null);

    const BASE_URL = 'https://0r24ppfh-8000.inc1.devtunnels.ms/rds/';

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            setBankData([]);

            try {
                const params = new URLSearchParams();
                if (selectedCategory !== 'all') {
                    params.append('bank_type', selectedCategory);
                }

                const fullUrl = `${BASE_URL}?${params.toString()}`;
                const response = await fetch(fullUrl);

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data = await response.json();

                const bankList = Array.isArray(data) ? data : data.results || [];
                setBankData(bankList);

            } catch (err) {
                console.error('API fetch error:', err);
                if (err instanceof TypeError) {
                    setError('Could not connect to the server. Please ensure it is running and accessible.');
                } else {
                    setError('Failed to fetch interest rates. Please try again later.');
                }
                setBankData([]);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [selectedCategory]);

    const handleCompareClick = (bank) => {
        setSelectedBanksForComparison((prevSelected) => {
            if (prevSelected.some(b => b.id === bank.id)) {
                return prevSelected.filter(b => b.id !== bank.id);
            }
            if (prevSelected.length < 2) {
                return [...prevSelected, bank];
            }
            return prevSelected;
        });
    };

    const handleClearComparison = () => {
        setSelectedBanksForComparison([]);
        setShowComparisonModal(false);
    };

    const filteredData = bankData.filter(bank =>
        bank.bank_name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getBankTypeLabel = (type) => {
        switch (type) {
            case 'public_sector': return 'Public Sector';
            case 'private_sector': return 'Private Sector';
            case 'small_finance_bank': return 'Small Finance Bank';
            default: return 'Other';
        }
    };

    return (
        <div className="bg-white p-4 md:p-6 rounded-xl shadow-lg mb-12">
            <div className="flex items-center mb-6">
                <TrendingUp className="w-8 h-8 text-teal-600 mr-3" />
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Current RD Interest Rates</h2>
            </div>

            <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="flex flex-wrap gap-2">
                    {BANK_TYPE_FILTERS.map(({ id, name, icon: Icon }) => (
                        <button
                            key={id}
                            onClick={() => {
                                setSelectedCategory(id);
                                handleClearComparison();
                            }}
                            className={`flex items-center px-3 py-2 md:px-4 rounded-full transition-all duration-200 text-sm ${
                                selectedCategory === id
                                    ? 'bg-gradient-to-r from-teal-600 to-blue-600 text-white shadow-md'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                        >
                            <Icon className="w-4 h-4 mr-2" />
                            {name}
                        </button>
                    ))}
                </div>

                <div className="relative flex-1 min-w-0 md:max-w-xs">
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

            {loading ? (
                <div className="text-center py-8">
                    <p className="text-gray-600 flex items-center justify-center">
                        <Clock className="animate-spin mr-2" /> Loading interest rates...
                    </p>
                </div>
            ) : error ? (
                <div className="text-center py-8 text-red-600 bg-red-50 rounded-lg">
                    <AlertCircle className="inline-block mr-2" />
                    <strong>Error:</strong> {error}
                    <p className="text-xs text-red-500 mt-2">Please check your network connection and ensure the local server at {BASE_URL} is running.</p>
                </div>
            ) : filteredData.length === 0 ? (
                <div className="text-center py-8 text-gray-600">
                    <Info className="inline-block mr-2" /> No banks found for this category or search term.
                </div>
            ) : (
                <div className="w-full overflow-x-auto">
                    {/* Mobile card view */}
                    <div className="md:hidden">
                        {filteredData.map((bank) => {
                            const isSelectedForComparison = selectedBanksForComparison.some(b => b.id === bank.id);
                            const compareButtonDisabled = selectedBanksForComparison.length >= 2 && !isSelectedForComparison;
                            return (
                                <div key={bank.id} className="border border-gray-200 rounded-lg mb-4 p-4 shadow-sm">
                                    <div className="flex items-center justify-between mb-4 pb-2 border-b">
                                        <div className="flex items-center">
                                            {bank.bank_logo_url && <img src={bank.bank_logo_url} alt="" className="w-6 h-6 mr-2 rounded-full" onError={(e) => e.target.style.display='none'}/>}
                                            <h3 className="font-bold text-gray-800">{bank.bank_name}</h3>
                                        </div>
                                        <div className="text-xs text-gray-500">
                                            Last Updated: {formatDate(bank.last_updated)}
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-3 gap-4 text-center text-xs">
                                        {TENURE_COLUMNS.slice(0, 6).map(col => {
                                            const rate = getRateForTenure(bank.tenures, col.minMonths, col.maxMonths);
                                            return (
                                                <div key={col.label}>
                                                    <div className="font-semibold text-gray-500">{col.label}</div>
                                                    {rate ? (
                                                        <div className="font-bold text-base text-gray-800">{rate.general.toFixed(2)}%</div>
                                                    ) : (
                                                        <div className="text-gray-400">-</div>
                                                    )}
                                                </div>
                                            )
                                        })}
                                    </div>
                                    <div className="flex justify-center items-center mt-4 pt-4 border-t gap-2">
                                        <button
                                            onClick={() => setHistoricalBank(bank)}
                                            className="inline-flex items-center px-3 py-1.5 rounded-md text-xs font-medium transition-colors duration-200 bg-green-100 text-green-700 hover:bg-green-200"
                                        >
                                            <History className="w-3 h-3 mr-1.5" /> History
                                        </button>
                                        <button
                                            onClick={() => handleCompareClick(bank)}
                                            disabled={compareButtonDisabled}
                                            className={`inline-flex items-center px-3 py-1.5 rounded-md text-xs font-medium transition-colors duration-200 ${
                                                isSelectedForComparison ? 'bg-red-100 text-red-700 hover:bg-red-200'
                                                    : compareButtonDisabled ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                                                        : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                                            }`}
                                        >
                                            <Scale className="w-3 h-3 mr-1.5" />
                                            {isSelectedForComparison ? 'Selected' : 'Compare'}
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                    {/* Desktop table view */}
                    <table className="hidden md:table w-full text-sm">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-3 py-3 text-left font-semibold text-gray-600">Bank / NBFC</th>
                                {/* <th className="px-3 py-3 text-left font-semibold text-gray-600">Type</th> */}
                                {TENURE_COLUMNS.map(col => (
                                    <th key={col.label} className="px-2 py-3 text-center font-semibold text-gray-600">{col.label}</th>
                                ))}
                                <th className="px-2 py-3 text-center font-semibold text-gray-600">Special Days</th>
                                <th className="px-2 py-3 text-center font-semibold text-gray-600">Last Updated</th>
                                <th className="px-3 py-3 text-center font-semibold text-gray-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {filteredData.map((bank) => {
                                const isSelectedForComparison = selectedBanksForComparison.some(b => b.id === bank.id);
                                const compareButtonDisabled = selectedBanksForComparison.length >= 2 && !isSelectedForComparison;
                                const specialRate = getSpecialRate(bank.tenures);

                                return (
                                    <tr key={bank.id} className="hover:bg-gray-50">
                                        <td className="px-3 py-4 font-medium text-gray-800">
                                            <div className="flex items-center">
                                                {bank.bank_logo_url && <img src={bank.bank_logo_url} alt="" className="w-5 h-5 mr-2 rounded-full" onError={(e) => e.target.style.display='none'}/>}
                                                <span>{bank.bank_name}</span>
                                            </div>
                                        </td>
                                        {/* <td className="px-3 py-4 text-left text-gray-700 text-xs">
                                            {getBankTypeLabel(bank.bank_type)}
                                        </td> */}
                                        {TENURE_COLUMNS.map(col => {
                                            const rate = getRateForTenure(bank.tenures, col.minMonths, col.maxMonths);
                                            return (
                                                <td key={col.label} className="px-2 py-4 text-center">
                                                    {rate ? (
                                                        <div>
                                                            <span className="font-semibold text-gray-800">{rate.general.toFixed(2)}%</span>
                                                            <span className="text-xs text-gray-500 ml-1">({rate.senior.toFixed(2)}%)</span>
                                                        </div>
                                                    ) : (
                                                        <span className="text-gray-400">-</span>
                                                    )}
                                                </td>
                                            )
                                        })}
                                        <td className="px-2 py-4 text-center">
                                            {specialRate && bank.application_url ? (
                                                <a href={bank.application_url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 hover:underline transition-colors">
                                                    <span className="font-semibold">{specialRate.general.toFixed(2)}%</span>
                                                    <span className="text-xs ml-1">({formatMonthsToYearsMonths(specialRate.months)})</span>
                                                </a>
                                            ) : specialRate ? (
                                                <div>
                                                    <span className="font-semibold text-blue-600">{specialRate.general.toFixed(2)}%</span>
                                                    <span className="text-xs text-blue-500 ml-1">({formatMonthsToYearsMonths(specialRate.months)})</span>
                                                </div>
                                            ) : (
                                                <span className="text-gray-400">-</span>
                                            )}
                                        </td>
                                        <td className="px-2 py-4 text-center text-gray-600">{formatDate(bank.last_updated)}</td>
                                        <td className="px-3 py-4 text-center">
                                            <div className="flex justify-center items-center gap-2">
                                                <button
                                                    onClick={() => setHistoricalBank(bank)}
                                                    className="inline-flex items-center px-3 py-1.5 rounded-md text-xs font-medium transition-colors duration-200 bg-green-100 text-green-700 hover:bg-green-200"
                                                >
                                                    <History className="w-4 h-4 mr-1.5" /> History
                                                </button>
                                                <button
                                                    onClick={() => handleCompareClick(bank)}
                                                    disabled={compareButtonDisabled}
                                                    className={`inline-flex items-center px-3 py-1.5 rounded-md text-xs font-medium transition-colors duration-200 ${
                                                        isSelectedForComparison ? 'bg-red-100 text-red-700 hover:bg-red-200'
                                                            : compareButtonDisabled ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                                                                : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                                                    }`}
                                                >
                                                    <Scale className="w-4 h-4 mr-1.5" />
                                                    {isSelectedForComparison ? 'Selected' : 'Compare'}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}

            {selectedBanksForComparison.length > 0 && (
                <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t border-gray-200 p-4 flex items-center justify-between z-40 animate-fade-in-up">
                    <div className="flex items-center space-x-3 overflow-x-auto">
                        <span className="text-gray-700 font-medium text-sm whitespace-nowrap">Selected ({selectedBanksForComparison.length}/2):</span>
                        {selectedBanksForComparison.map(bank => (
                            <span key={bank.id} className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-800 whitespace-nowrap">
                                {bank.bank_logo_url && <img src={bank.bank_logo_url} alt="" className="w-4 h-4 mr-1.5 rounded-full" onError={(e) => e.target.style.display='none'} />}
                                {bank.bank_name}
                                <button
                                    onClick={() => handleCompareClick(bank)}
                                    className="ml-1.5 text-blue-600 hover:text-blue-900"
                                    aria-label={`Remove ${bank.bank_name}`}
                                >
                                    <XCircle className="w-3 h-3" />
                                </button>
                            </span>
                        ))}
                    </div>
                    <div className="flex space-x-2">
                        <button
                            onClick={handleClearComparison}
                            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors text-sm font-medium"
                        >
                            Clear
                        </button>
                        <button
                            onClick={() => setShowComparisonModal(true)}
                            disabled={selectedBanksForComparison.length < 2}
                            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                                selectedBanksForComparison.length === 2
                                    ? 'bg-gradient-to-r from-teal-600 to-blue-600 text-white hover:opacity-90'
                                    : 'bg-gray-300 text-gray-600 cursor-not-allowed'
                            }`}
                        >
                            Compare
                        </button>
                    </div>
                </div>
            )}

            {/* Modals */}
            {showComparisonModal && (
                <BankComparisonModal
                    banks={selectedBanksForComparison}
                    onClose={() => setShowComparisonModal(false)}
                />
            )}
            {historicalBank && (
                <HistoricalDataModal
                    bank={historicalBank}
                    onClose={() => setHistoricalBank(null)}
                />
            )}
        </div>
    );
};

// --- Other Components (Unchanged) ---
const TypesOfRD = () => {
    const [expandedType, setExpandedType] = useState(null);

    const toggleExpand = (id) => {
        setExpandedType(expandedType === id ? null : id);
    };

    return (
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-12">
            <div className="flex items-center mb-6">
                <FileText className="w-8 h-8 text-teal-600 mr-3" />
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Types of Recurring Deposits</h2>
            </div>
            <div className="space-y-4">
                {RD_TYPES.map((type) => (
                    <div key={type.id} className="border border-gray-200 rounded-lg overflow-hidden">
                        <button
                            onClick={() => toggleExpand(type.id)}
                            className="flex justify-between items-center w-full px-5 py-4 text-left bg-gray-50 hover:bg-gray-100 transition-colors duration-200 focus:outline-none"
                        >
                            <span className="flex items-center">
                                <type.icon className="w-5 h-5 text-teal-600 mr-4" />
                                <span className="font-semibold text-lg text-gray-800">{type.name}</span>
                            </span>
                            {expandedType === type.id ? (
                                <ChevronUp className="w-5 h-5 text-gray-500" />
                            ) : (
                                <ChevronDown className="w-5 h-5 text-gray-500" />
                            )}
                        </button>
                        {expandedType === type.id && (
                            <div className="px-5 py-4 bg-white text-gray-700 transition-all duration-300 ease-in-out">
                                <p>{type.details}</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

const BenefitsAndFeatures = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg">
            <div className="flex items-center mb-6">
                <CheckCircle className="w-8 h-8 text-teal-600 mr-3" />
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Benefits of an RD</h2>
            </div>
            <div className="space-y-6">
                {BENEFITS.map((benefit, index) => (
                    <div key={index} className="flex items-start">
                        <benefit.icon className="w-6 h-6 text-teal-500 mt-1 flex-shrink-0" />
                        <div className="ml-4">
                            <h3 className="text-lg font-semibold text-gray-800">{benefit.title}</h3>
                            <p className="text-gray-600">{benefit.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg">
            <div className="flex items-center mb-6">
                <Info className="w-8 h-8 text-teal-600 mr-3" />
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Key Features of RDs</h2>
            </div>
            <div className="space-y-6">
                {FEATURES.map((feature, index) => (
                    <div key={index} className="flex items-start">
                        <feature.icon className="w-6 h-6 text-teal-500 mt-1 flex-shrink-0" />
                        <div className="ml-4">
                            <h3 className="text-lg font-semibold text-gray-800">{feature.title}</h3>
                            <p className="text-gray-600">{feature.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

const FAQs = () => {
    const [openFaq, setOpenFaq] = useState(null);

    const toggleFaq = (index) => {
        setOpenFaq(openFaq === index ? null : index);
    };

    return (
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-12">
            <div className="flex items-center mb-6">
                <HelpCircle className="w-8 h-8 text-teal-600 mr-3" />
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Frequently Asked Questions</h2>
            </div>
            <div className="space-y-4">
                {FAQS.map((faq, index) => (
                    <div key={index} className="border-b border-gray-200 last:border-b-0">
                        <button
                            onClick={() => toggleFaq(index)}
                            className="flex justify-between items-center w-full py-4 text-left focus:outline-none"
                        >
                            <span className="font-semibold text-lg text-gray-800">{faq.q}</span>
                            {openFaq === index ? (
                                <ChevronUp className="w-5 h-5 text-gray-500" />
                            ) : (
                                <ChevronDown className="w-5 h-5 text-gray-500" />
                            )}
                        </button>
                        {openFaq === index && (
                            <div className="pb-4 text-gray-600">
                                <p>{faq.a}</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

// Main component combining all sections
const RDPage = () => {
    return (
        <div className="bg-gray-50 font-sans">
            <Header />
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20">
                <InterestRatesTable />
                <TypesOfRD />
                <BenefitsAndFeatures />
                <FAQs />
            </main>
            <footer className="bg-gray-800 text-white text-center p-6 mt-12">
                <p>&copy; {new Date().getFullYear()} RD Guide. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default RDPage;