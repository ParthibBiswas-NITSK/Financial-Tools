'use client';

import React, { useState, useEffect } from 'react';
import {
    Building, PiggyBank, Banknote, HandCoins,
    CalendarDays, ShieldCheck, Percent, TrendingUp, Info,
    ChevronDown, ChevronUp, Users, FileText, CheckCircle,
    AlertCircle, Search, Clock, CheckSquare, XSquare, Equal, Scale, XCircle
} from 'lucide-react';
import moment from 'moment-timezone';

// --- TypeScript Interfaces ---
// (Can be in a separate file like types/fd.ts and imported)

interface HistoricalRate {
    min_tenure_months: number;
    max_tenure_months: number;
    general_citizen_rate: number;
    senior_citizen_rate: number;
    effective_from: string; // ISO 8601 date-time string
    id: number;
    fd_rate_id: number;
}

interface Tenor {
    min_tenure_months: number;
    max_tenure_months: number;
    general_citizen_rate: number;
    senior_citizen_rate: number;
    special_days: string | null;
    special_days_link: string | null;
    effective_start_date: string; // YYYY-MM-DD date string
    is_special_rate: boolean;
    id: number;
    historical_rates: HistoricalRate[];
}

interface RawBankData { // This represents the structure directly from your FastAPI
    bank_name: string;
    bank_type: "private" | "public" | "small_finance" | "post_office" | "generic";
    logo_url: string;
    last_modified: string; // ISO 8601 date-time string
    is_checked: boolean;
    is_active: boolean;
    is_online_opening_available: boolean;
    min_deposit_amount: number;
    is_tax_saver: boolean;
    interest_payout_frequency: string;
    premature_withdrawal_allowed: boolean;
    loan_against_fd_available: boolean;
    online_application_available: boolean;
    id: number;
    tenors: Tenor[];
}

// This represents the structure used by your React components for display
interface BankDisplayData {
    id: number | string;
    name: string;
    // New specific tenor columns as per your desired layout
    '7_45_days_general': string;
    '7_45_days_senior': string;
    '46_179_days_general': string;
    '46_179_days_senior': string;
    '180_210_days_general': string;
    '180_210_days_senior': string;
    '1_year_general': string;
    '1_year_senior': string;
    '2_years_general': string;
    '2_years_senior': string;
    '5_year_general': string;
    '5_year_senior': string;
    
    specialDays: string | null;
    specialDaysLink: string | null;

    highest_general: string; // Still useful for general overview
    highest_senior: string; // Still useful for general overview
    lastModified: string | null;
    checkedIn: boolean;
    bankType: string;
    isPostOffice: boolean; // Derived property for convenience
    allTenors: Tenor[]; // Raw tenors
    min_deposit_amount: number; // Added for comparison modal
    is_tax_saver: boolean; // Added for comparison modal
    interest_payout_frequency: string; // Added for comparison modal
    premature_withdrawal_allowed: boolean; // Added for comparison modal
    loan_against_fd_available: boolean; // Added for comparison modal
    online_application_available: boolean; // Added for comparison modal
    logo_url: string; // Added for comparison modal
}

interface CategorizedFdData {
    top20: BankDisplayData[];
    public: BankDisplayData[];
    private: BankDisplayData[];
    smallfinance: BankDisplayData[];
    postoffice: BankDisplayData[];
}

// --- Helper Functions ---

/**
 * Transforms raw FD data from the backend into a more usable format for display.
 * It calculates the highest general citizen rate and the highest senior citizen rate.
 * It extracts rates for common tenor periods by intelligently parsing tenor strings and categorizes banks by 'bank_type'.
 * @param {RawBankData[]} rawData - The raw FD data array received from the API.
 * @returns {CategorizedFdData} - An object with transformed FD data categorized by bank type.
*/
const transformBankData = (rawData: RawBankData[]): CategorizedFdData => {
    const categorizedData: CategorizedFdData = {
        top20: [],
        public: [],
        private: [],
        smallfinance: [],
        postoffice: [],
    };

    rawData.forEach((item) => {
        const bankData: BankDisplayData = {
            id: item.id,
            name: item.bank_name,
            // Initialize new specific tenor columns
            '7_45_days_general': '',
            '7_45_days_senior': '',
            '46_179_days_general': '',
            '46_179_days_senior': '',
            '180_210_days_general': '',
            '180_210_days_senior': '',
            '1_year_general': '',
            '1_year_senior': '',
            '2_years_general': '',
            '2_years_senior': '',
            '5_year_general': '',
            '5_year_senior': '',
            specialDays: null,
            specialDaysLink: null,
            highest_general: '',
            highest_senior: '',
            lastModified: null,
            checkedIn: item.is_checked,
            bankType: item.bank_type ? item.bank_type.toLowerCase() : 'other',
            isPostOffice: item.bank_type === 'post_office',
            allTenors: item.tenors,
            min_deposit_amount: item.min_deposit_amount,
            is_tax_saver: item.is_tax_saver,
            interest_payout_frequency: item.interest_payout_frequency,
            premature_withdrawal_allowed: item.premature_withdrawal_allowed,
            loan_against_fd_available: item.loan_against_fd_available,
            online_application_available: item.online_application_available,
            logo_url: item.logo_url,
        };

        let maxGeneralRate = 0;
        let maxSeniorRate = 0;
        
        // Use maps to store the best rate for each specific bucket
        const tenorBucketRates: { [key: string]: { general: number; senior: number; specialDays: string | null; specialDaysLink: string | null } } = {};

        item.tenors.forEach((tenor) => {
            const general = parseFloat(tenor.general_citizen_rate.toString());
            const senior = parseFloat(tenor.senior_citizen_rate.toString());

            if (!isNaN(general) && general > maxGeneralRate) {
                maxGeneralRate = general;
            }
            if (!isNaN(senior) && senior > maxSeniorRate) {
                maxSeniorRate = senior;
            }

            const minMonths = tenor.min_tenure_months;
            const maxMonths = tenor.max_tenure_months;

            // Helper to assign rate to a specific bucket if it's the best so far for that bucket
            const assignToBucket = (bucketKey: string, gRate: number, sRate: number, specialDays: string | null = null, specialDaysLink: string | null = null) => {
                // If a rate for this bucket already exists, only update if the new general rate is higher
                if (!tenorBucketRates[bucketKey] || gRate > tenorBucketRates[bucketKey].general) {
                    tenorBucketRates[bucketKey] = { general: gRate, senior: sRate, specialDays, specialDaysLink };
                }
            };

            // Map to specific buckets
            if (minMonths >= 7 && maxMonths <= 45) {
                assignToBucket('7_45_days', general, senior);
            }
            if (minMonths >= 46 && maxMonths <= 179) {
                assignToBucket('46_179_days', general, senior);
            }
            if (minMonths >= 180 && maxMonths <= 210) {
                assignToBucket('180_210_days', general, senior);
            }
            if (minMonths === 12 && maxMonths === 12) { // Exactly 1 Year
                assignToBucket('1_year', general, senior);
            }
            if (minMonths === 24 && maxMonths === 24) { // Exactly 2 Years
                assignToBucket('2_years', general, senior);
            }
            if (minMonths === 60 && maxMonths === 60) { // Exactly 5 Years
                assignToBucket('5_year', general, senior);
            }
            // For "Special Days", we'll pick the first one encountered if applicable
            if (tenor.is_special_rate && tenor.special_days) {
                bankData.specialDays = tenor.special_days;
                bankData.specialDaysLink = tenor.special_days_link;
            }
        });

        const formatRate = (rate: number) => (typeof rate === 'number' && !isNaN(rate) && rate > 0) ? `${rate.toFixed(2)}` : '-'; // Removed '%' here, added in JSX

        // Assign formatted rates to bankData
        if (tenorBucketRates['7_45_days']) {
            bankData['7_45_days_general'] = formatRate(tenorBucketRates['7_45_days'].general);
            bankData['7_45_days_senior'] = formatRate(tenorBucketRates['7_45_days'].senior);
        }
        if (tenorBucketRates['46_179_days']) {
            bankData['46_179_days_general'] = formatRate(tenorBucketRates['46_179_days'].general);
            bankData['46_179_days_senior'] = formatRate(tenorBucketRates['46_179_days'].senior);
        }
        if (tenorBucketRates['180_210_days']) {
            bankData['180_210_days_general'] = formatRate(tenorBucketRates['180_210_days'].general);
            bankData['180_210_days_senior'] = formatRate(tenorBucketRates['180_210_days'].senior);
        }
        if (tenorBucketRates['1_year']) {
            bankData['1_year_general'] = formatRate(tenorBucketRates['1_year'].general);
            bankData['1_year_senior'] = formatRate(tenorBucketRates['1_year'].senior);
        }
        if (tenorBucketRates['2_years']) {
            bankData['2_years_general'] = formatRate(tenorBucketRates['2_years'].general);
            bankData['2_years_senior'] = formatRate(tenorBucketRates['2_years'].senior);
        }
        if (tenorBucketRates['5_year']) {
            bankData['5_year_general'] = formatRate(tenorBucketRates['5_year'].general);
            bankData['5_year_senior'] = formatRate(tenorBucketRates['5_year'].senior);
        }

        bankData.highest_general = formatRate(maxGeneralRate);
        bankData.highest_senior = formatRate(maxSeniorRate);

        if (item.last_modified) {
            const lastModifiedMoment = moment.utc(item.last_modified).tz('Asia/Kolkata');
            bankData.lastModified = lastModifiedMoment.format('DD MMM YYYY'); // Format as DD Mon YYYY
        } else {
            bankData.lastModified = 'N/A';
        }

        categorizedData.top20.push(bankData);

        if (bankData.bankType === 'public') {
            categorizedData.public.push(bankData);
        } else if (bankData.bankType === 'private') {
            categorizedData.private.push(bankData);
        } else if (bankData.bankType === 'small_finance') {
            categorizedData.smallfinance.push(bankData);
        } else if (bankData.bankType === 'post_office') {
            categorizedData.postoffice.push(bankData);
        }
    });

    return categorizedData;
};

// --- Constants (Static data for Post Office - updated to match BankDisplayData structure if used as fallback) ---
const BANK_DATA_STATIC: CategorizedFdData = {
    top20: [], public: [], private: [], smallfinance: [],
    postoffice: [
        {
            id: 'po1', name: 'India Post Office', bankType: 'post_office', isPostOffice: true, logo_url: "https://example.com/india_post_logo.png",
            '7_45_days_general': '-', '7_45_days_senior': '-',
            '46_179_days_general': '-', '46_179_days_senior': '-',
            '180_210_days_general': '-', '180_210_days_senior': '-',
            '1_year_general': '6.90', '1_year_senior': '6.90',
            '2_years_general': '7.00', '2_years_senior': '7.00',
            '5_year_general': '7.50', '5_year_senior': '7.50',
            specialDays: null, specialDaysLink: null,
            highest_general: '7.50', highest_senior: '7.50',
            lastModified: '13 Jul 2025', checkedIn: true, min_deposit_amount: 1000, is_tax_saver: false,
            interest_payout_frequency: "Annually", premature_withdrawal_allowed: false, loan_against_fd_available: false, online_application_available: false,
            allTenors: [
                { id: 1, min_tenure_months: 12, max_tenure_months: 12, general_citizen_rate: 6.90, senior_citizen_rate: 6.90, special_days: null, special_days_link: null, effective_start_date: "2025-08-01", is_special_rate: false, historical_rates: [] },
                { id: 2, min_tenure_months: 24, max_tenure_months: 24, general_citizen_rate: 7.00, senior_citizen_rate: 7.00, special_days: null, special_days_link: null, effective_start_date: "2025-08-01", is_special_rate: false, historical_rates: [] },
                { id: 3, min_tenure_months: 36, max_tenure_months: 36, general_citizen_rate: 7.10, senior_citizen_rate: 7.10, special_days: null, special_days_link: null, effective_start_date: "2025-08-01", is_special_rate: false, historical_rates: [] },
                { id: 4, min_tenure_months: 60, max_tenure_months: 60, general_citizen_rate: 7.50, senior_citizen_rate: 7.50, special_days: "5 Year Tax Saver TD", special_days_link: "https://www.indiapost.gov.in/fd-schemes", effective_start_date: "2025-08-01", is_special_rate: true, historical_rates: [] }
            ]
        }
    ]
};

const FD_TYPES = [
    {
        id: 'standard',
        name: 'Standard Fixed Deposit',
        icon: PiggyBank,
        description: 'Can be opened by Resident Indians, firms, companies, etc. Offers higher interest rates than savings accounts.',
        details: 'Standard FDs offer guaranteed returns and are suitable for all types of investors looking for safe investment options. Interest can be paid out periodically or compounded and paid at maturity.'
    },
    {
        id: 'tax-saving',
        name: 'Tax-Saving FD',
        icon: Percent,
        description: 'Allows tax deduction up to ₹1.5 lakh under Section 80C with a mandatory 5-year lock-in period.',
        details: 'Only available for Resident Individuals and Hindu Undivided Families (HUFs). The principal amount qualifies for tax deduction, but the interest earned is fully taxable as per your income tax slab.'
    }
];

const BENEFITS = [
    {
        icon: CheckCircle,
        title: 'Guaranteed Returns',
        description: 'Fixed interest rates remain the same till maturity, providing income certainty regardless of market fluctuations.'
    },
    {
        icon: ShieldCheck,
        title: 'Capital Protection',
        description: 'Deposits up to ₹5 lakh are insured under the Deposit Insurance and Credit Guarantee Corporation (DICGC) for scheduled banks, ensuring your capital is safe.'
    },
    {
        icon: Percent,
        title: 'Tax Benefits',
        description: 'Tax-saving FDs (5-year lock-in) offer tax deductions up to ₹1.5 lakh under Section 80C of the Income Tax Act.'
    },
    {
        icon: HandCoins,
        title: 'Loan Facility',
        description: 'You can use your FD as collateral to avail loans or secured credit cards, providing liquidity without breaking the deposit prematurely.'
    }
];

const FEATURES = [
    {
        icon: PiggyBank,
        title: 'Low Minimum Deposit',
        description: 'Start investing with amounts as low as ₹1,000, making FDs accessible to a wide range of investors.'
    },
    {
        icon: CalendarDays,
        title: 'Flexible Tenure',
        description: 'Choose a deposit tenure ranging from 7 days to 10 years, allowing you to align investments with your financial goals.'
    },
    {
        icon: TrendingUp,
        title: 'Multiple Payout Options',
        description: 'Opt for monthly, quarterly, half-yearly, yearly, or cumulative (at maturity) interest payout options based on your income needs.'
    },
    {
        icon: AlertCircle,
        title: 'Premature Withdrawal',
        description: 'While generally allowed, early withdrawal is usually subject to a penalty, which might reduce the interest rate earned.'
    }
];

const FAQS = [
    {
        q: 'Why should I invest in FD?',
        a: 'FDs offer a combination of guaranteed returns, capital protection (up to ₹5 lakh via DICGC), potential tax benefits (for tax-saving FDs), and the flexibility to be used as collateral for loans, making them a secure and versatile investment option.'
    },
    {
        q: 'What is the minimum deposit amount for FD?',
        a: 'The minimum deposit amount for an FD typically ranges from ₹1,000 to ₹10,000, depending on the bank and the type of FD. Some tax-saving FDs may allow deposits as low as ₹100.'
    },
    {
        q: 'Are Fixed Deposits taxable?',
        a: 'Yes, the interest earned on Fixed Deposits is taxable. It is added to your total income and taxed as per your applicable income tax slab. Banks also deduct TDS (Tax Deducted at Source) if the interest exceeds a certain limit (₹40,000 for general citizens, ₹50,000 for senior citizens in a financial year).'
    },
    {
        q: 'What is DICGC insurance for FDs?',
        a: 'DICGC (Deposit Insurance and Credit Guarantee Corporation) provides insurance cover for deposits in all commercial banks, including Small Finance Banks, up to a maximum of ₹5 lakh per depositor per bank. This means if a bank fails, your deposits up to ₹5 lakh are safe.'
    }
];

// --- Components ---

/**
 * Renders the header section of the FD information page.
 */
const Header = () => (
    <header className="bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white pt-28 pb-16 px-4 md:px-8 lg:px-16 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full"></div>
            <div className="absolute bottom-10 right-20 w-40 h-40 bg-white rounded-full"></div>
            <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-white rounded-full"></div>
        </div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight">
                Fixed Deposit Guide
            </h1>
            <p className="text-lg md:text-xl text-teal-100 max-w-3xl mx-auto">
                Everything you need to know about Fixed Deposits - rates, types, benefits, and how to invest.
            </p>
        </div>
    </header>
);

/**
 * Displays a table of current FD interest rates, with categories and search functionality.
 * @param {Object} props - Component props.
 * @param {CategorizedFdData} props.categorizedFdData - Dynamically fetched and categorized FD data.
 * @param {boolean} props.loading - Indicates if data is currently being loaded.
 * @param {BankDisplayData[]} props.selectedBanks - Array of banks selected for comparison.
 * @param {Function} props.toggleCompareBank - Function to add/remove a bank from comparison.
 * @param {Function} props.onViewHistorical - Function to trigger viewing historical data for a bank.
*/
const InterestRatesTable = ({ categorizedFdData, loading, selectedBanks, toggleCompareBank, onViewHistorical }: {
    categorizedFdData: CategorizedFdData;
    loading: boolean;
    selectedBanks: BankDisplayData[];
    toggleCompareBank: (bank: BankDisplayData) => void;
    onViewHistorical: (bank: BankDisplayData) => void; // Added prop
}) => {
    const [selectedCategory, setSelectedCategory] = useState<keyof CategorizedFdData>('top20');
    const [searchTerm, setSearchTerm] = useState('');

    const getSelectedData = (): BankDisplayData[] => {
        let data = categorizedFdData[selectedCategory] || [];
        // Optional: If API data for 'postoffice' is empty, you might want to fall back to static data
        if (selectedCategory === 'postoffice' && data.length === 0) {
            data = BANK_DATA_STATIC.postoffice;
        }
        return data;
    };

    const selectedData = getSelectedData();

    const filteredData = selectedData.filter((bank) =>
        bank.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-12">
            <div className="flex items-center mb-6">
                <TrendingUp className="w-8 h-8 text-teal-600 mr-3" />
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Current Interest Rates</h2>
            </div>

            <div className="flex flex-col md:flex-row gap-4 mb-6">
                <CategorySelector
                    selectedCategory={selectedCategory}
                    setSelectedCategory={setSelectedCategory}
                />
                <SearchInput
                    searchTerm={searchTerm}
                    setSearchTerm={setSearchTerm}
                />
            </div>

            {loading && selectedCategory === 'top20' ? (
                <div className="text-center py-8 text-gray-500">
                    <p className="animate-pulse">Loading bank data... ⏳</p>
                </div>
            ) : (
                <RatesTable
                    data={filteredData}
                    selectedBanks={selectedBanks}
                    toggleCompareBank={toggleCompareBank}
                    onViewHistorical={onViewHistorical} // Pass down the new prop
                />
            )}
        </div>
    );
};

/**
 * Allows selecting different categories of banks for the rates table.
 */
const CategorySelector = ({ selectedCategory, setSelectedCategory }: {
    selectedCategory: keyof CategorizedFdData;
    setSelectedCategory: (category: keyof CategorizedFdData) => void;
}) => (
    <div className="flex flex-wrap gap-2">
        {[
            { id: 'top20', name: 'Top Banks', icon: TrendingUp },
            { id: 'public', name: 'Public Sector', icon: Building },
            { id: 'private', name: 'Private Sector', icon: Banknote },
            { id: 'smallfinance', name: 'Small Finance', icon: Users },
            { id: 'postoffice', name: 'Post Office', icon: HandCoins }
        ].map(({ id, name, icon: Icon }) => (
            <button
                key={id}
                onClick={() => setSelectedCategory(id as keyof CategorizedFdData)}
                className={`flex items-center px-4 py-2 rounded-full transition-all duration-200 ${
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
);

/**
 * Search input for filtering banks in the rates table.
 */
const SearchInput = ({ searchTerm, setSearchTerm }: { searchTerm: string; setSearchTerm: (term: string) => void }) => (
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
);

/**
 * Renders the actual table of interest rates with fixed tenor columns.
 */
const RatesTable = ({ data, selectedBanks, toggleCompareBank, onViewHistorical }: {
    data: BankDisplayData[];
    selectedBanks: BankDisplayData[];
    toggleCompareBank: (bank: BankDisplayData) => void;
    onViewHistorical: (bank: BankDisplayData) => void; // Added prop
}) => {
    // Define the tenor columns as they appear in your desired layout
    const tenorColumns = [
        { key: '7_45_days', label: '7-45 Days' },
        { key: '46_179_days', label: '46-179 Days' },
        { key: '180_210_days', label: '180-210 Days' },
        { key: '1_year', label: '1 Year' },
        { key: '2_years', label: '2 Years' },
        { key: '5_year', label: '5 Year' },
    ];

    return (
        <div className="overflow-x-auto border border-gray-200 rounded-lg shadow-sm">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gradient-to-r from-teal-50 to-blue-50">
                    <tr>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Bank / NBFC</th>
                        {tenorColumns.map((tenor) => (
                            <th key={tenor.key} className="px-2 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                {tenor.label}
                            </th>
                        ))}
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Special Days</th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Last Updated</th>
                        <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">Actions</th> {/* Changed header */}
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-100">
                    {data.length > 0 ? (
                        data.map((bank) => {
                            const isSelectedForComparison = selectedBanks.some(b => b.id === bank.id);
                            const compareButtonDisabled = selectedBanks.length >= 2 && !isSelectedForComparison;

                            return (
                                <tr key={bank.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-4 py-3 whitespace-nowrap font-medium text-gray-800">{bank.name}</td>
                                    {tenorColumns.map((tenor) => {
                                        const generalRate = bank[`${tenor.key}_general` as keyof BankDisplayData];
                                        const seniorRate = bank[`${tenor.key}_senior` as keyof BankDisplayData];
                                        return (
                                            // MODIFICATION START: Removed whitespace-nowrap from here
                                            <td key={`${bank.id}-${tenor.key}`} className="px-2 py-3 text-center text-teal-600 font-semibold">
                                                {generalRate && generalRate !== '-' ? `${generalRate}%` : '-'}
                                                {seniorRate && seniorRate !== '-' && seniorRate !== generalRate ? (
                                                    <>
                                                        <br /> {/* Forces a new line */}
                                                        <span className="text-gray-600 text-xs">({seniorRate}%)</span>
                                                    </>
                                                ) : null}
                                            </td>
                                            // MODIFICATION END
                                        );
                                    })}
                                    <td className="px-4 py-3 text-sm text-gray-600">
                                        {bank.specialDays ? (
                                            bank.specialDaysLink ? (
                                                <a href={bank.specialDaysLink} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                                                    {bank.specialDays}
                                                </a>
                                            ) : (
                                                bank.specialDays
                                            )
                                        ) : '-'}
                                    </td>
                                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">{bank.lastModified}</td>
                                    <td className="px-4 py-3 text-center">
                                        <div className="flex flex-col gap-2 items-center">
                                            <button
                                                onClick={() => toggleCompareBank(bank)}
                                                disabled={compareButtonDisabled}
                                                className={`inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md shadow-sm 
                                                            ${isSelectedForComparison
                                                                ? 'bg-red-100 text-red-700 hover:bg-red-200'
                                                                : 'bg-teal-100 text-teal-700 hover:bg-teal-200'}
                                                            ${compareButtonDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                                            >
                                                {isSelectedForComparison ? <XCircle className="w-4 h-4 mr-1" /> : <Scale className="w-4 h-4 mr-1" />}
                                                {isSelectedForComparison ? 'Remove' : 'Compare'}
                                            </button>
                                            {bank.allTenors.some(t => t.historical_rates && t.historical_rates.length > 0) && (
                                                <button
                                                    onClick={() => onViewHistorical(bank)}
                                                    className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md shadow-sm 
                                                                bg-purple-100 text-purple-700 hover:bg-purple-200"
                                                >
                                                    <Clock className="w-4 h-4 mr-1" />
                                                    History
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            );
                        })
                    ) : (
                        <tr>
                            <td colSpan={10} className="px-6 py-4 text-center text-gray-500">
                                No bank data available for this category or search.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

// --- New Component: Comparison Modal ---
interface ComparisonModalProps {
    selectedBanks: BankDisplayData[];
    onClose: () => void;
}

const ComparisonModal: React.FC<ComparisonModalProps> = ({ selectedBanks, onClose }) => {
    if (selectedBanks.length === 0) return null;

    const tenorColumns = [
        { key: '7_45_days', label: '7-45 Days' },
        { key: '46_179_days', label: '46-179 Days' },
        { key: '180_210_days', label: '180-210 Days' },
        { key: '1_year', label: '1 Year' },
        { key: '2_years', label: '2 Years' },
        { key: '5_year', label: '5 Year' },
    ];

    const formatRateForDisplay = (rate: string) => (rate !== '-') ? `${rate}%` : '-';

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-5xl w-full max-h-[90vh] overflow-y-auto relative">
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 p-2 rounded-full hover:bg-gray-100 transition-colors"
                    aria-label="Close comparison"
                >
                    <XCircle className="w-6 h-6" />
                </button>
                <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-800 mb-6">Compare Fixed Deposit Rates</h3>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gradient-to-r from-teal-50 to-blue-50">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Feature</th>
                                    {selectedBanks.map((bank) => (
                                        <th key={bank.id} className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                            {bank.logo_url && <img src={bank.logo_url} alt={`${bank.name} logo`} className="h-8 mx-auto mb-2" />}
                                            {bank.name}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-100">
                                <tr>
                                    <td className="px-4 py-3 text-sm font-medium text-gray-700">Highest General Rate</td>
                                    {selectedBanks.map((bank) => (
                                        <td key={bank.id} className="px-4 py-3 text-center text-teal-700 font-semibold text-sm">
                                            {formatRateForDisplay(bank.highest_general)}
                                        </td>
                                    ))}
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 text-sm font-medium text-gray-700">Highest Senior Rate</td>
                                    {selectedBanks.map((bank) => (
                                        <td key={bank.id} className="px-4 py-3 text-center text-blue-700 font-semibold text-sm">
                                            {formatRateForDisplay(bank.highest_senior)}
                                        </td>
                                    ))}
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 text-sm font-medium text-gray-700">Last Updated</td>
                                    {selectedBanks.map((bank) => (
                                        <td key={bank.id} className="px-4 py-3 text-center text-gray-600 text-sm">
                                            {bank.lastModified}
                                        </td>
                                    ))}
                                </tr>
                                <tr>
                                    <td colSpan={selectedBanks.length + 1} className="p-0">
                                        <div className="bg-gray-50 px-4 py-3 font-semibold text-gray-700 text-sm">Rates by Tenure (General / Senior)</div>
                                    </td>
                                </tr>
                                {tenorColumns.map((tenor) => (
                                    <tr key={tenor.key}>
                                        <td className="px-4 py-3 text-sm text-gray-700 font-medium">{tenor.label}</td>
                                        {selectedBanks.map((bank) => {
                                            const generalRate = bank[`${tenor.key}_general` as keyof BankDisplayData];
                                            const seniorRate = bank[`${tenor.key}_senior` as keyof BankDisplayData];
                                            return (
                                                // MODIFICATION START: Updated for new line and brackets
                                                <td key={`${bank.id}-${tenor.key}`} className="px-4 py-3 text-center text-sm">
                                                    <div className="font-semibold text-teal-700">
                                                        {formatRateForDisplay(generalRate)}
                                                    </div>
                                                    {seniorRate && seniorRate !== '-' && seniorRate !== generalRate ? (
                                                        <div className="text-gray-600 text-xs">
                                                            ({formatRateForDisplay(seniorRate)})
                                                        </div>
                                                    ) : null}
                                                </td>
                                                // MODIFICATION END
                                            );
                                        })}
                                    </tr>
                                ))}
                                {/* Additional Features for Comparison */}
                                <tr>
                                    <td colSpan={selectedBanks.length + 1} className="p-0">
                                        <div className="bg-gray-50 px-4 py-3 font-semibold text-gray-700 text-sm">Key Features</div>
                                    </td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 text-sm font-medium text-gray-700">Min Deposit Amount</td>
                                    {selectedBanks.map((bank) => (
                                        <td key={bank.id} className="px-4 py-3 text-center text-gray-600 text-sm">
                                            ₹{bank.min_deposit_amount.toLocaleString('en-IN')}
                                        </td>
                                    ))}
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 text-sm font-medium text-gray-700">Tax Saver FD (5-year)</td>
                                    {selectedBanks.map((bank) => (
                                        <td key={bank.id} className="px-4 py-3 text-center text-sm">
                                            {bank.is_tax_saver ? <CheckSquare className="w-5 h-5 text-green-500 mx-auto" /> : <XSquare className="w-5 h-5 text-red-500 mx-auto" />}
                                        </td>
                                    ))}
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 text-sm font-medium text-gray-700">Interest Payout Freq.</td>
                                    {selectedBanks.map((bank) => (
                                        <td key={bank.id} className="px-4 py-3 text-center text-gray-600 text-sm">
                                            {bank.interest_payout_frequency || '-'}
                                        </td>
                                    ))}
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 text-sm font-medium text-gray-700">Premature Withdrawal</td>
                                    {selectedBanks.map((bank) => (
                                        <td key={bank.id} className="px-4 py-3 text-center text-sm">
                                            {bank.premature_withdrawal_allowed ? <CheckSquare className="w-5 h-5 text-green-500 mx-auto" /> : <XSquare className="w-5 h-5 text-red-500 mx-auto" />}
                                        </td>
                                    ))}
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 text-sm font-medium text-gray-700">Loan Against FD</td>
                                    {selectedBanks.map((bank) => (
                                        <td key={bank.id} className="px-4 py-3 text-center text-sm">
                                            {bank.loan_against_fd_available ? <CheckSquare className="w-5 h-5 text-green-500 mx-auto" /> : <XSquare className="w-5 h-5 text-red-500 mx-auto" />}
                                        </td>
                                    ))}
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 text-sm font-medium text-gray-700">Online Application</td>
                                    {selectedBanks.map((bank) => (
                                        <td key={bank.id} className="px-4 py-3 text-center text-sm">
                                            {bank.online_application_available ? <CheckSquare className="w-5 h-5 text-green-500 mx-auto" /> : <XSquare className="w-5 h-5 text-red-500 mx-auto" />}
                                        </td>
                                    ))}
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};


// --- Historical Rates Modal ---
interface HistoricalRatesModalProps {
    bank: BankDisplayData | null;
    onClose: () => void;
}

const HistoricalRatesModal: React.FC<HistoricalRatesModalProps> = ({ bank, onClose }) => {
    if (!bank) return null;

    // Filter tenors that actually have historical data
    const tenorsWithHistory = bank.allTenors.filter(t => t.historical_rates && t.historical_rates.length > 0);

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative">
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 p-2 rounded-full hover:bg-gray-100 transition-colors"
                    aria-label="Close historical rates"
                >
                    <XCircle className="w-6 h-6" />
                </button>
                <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-800 mb-6">{bank.name} - Historical FD Rates</h3>
                    {tenorsWithHistory.length > 0 ? (
                        tenorsWithHistory.map((tenor) => (
                            <div key={tenor.id} className="mb-8 p-4 border border-gray-200 rounded-lg bg-gray-50">
                                <h4 className="text-lg font-semibold text-gray-800 mb-3">
                                    Tenure: {tenor.min_tenure_months === tenor.max_tenure_months
                                        ? `${tenor.min_tenure_months} Months`
                                        : `${tenor.min_tenure_months}-${tenor.max_tenure_months} Months`}
                                </h4>
                                <div className="overflow-x-auto">
                                    <table className="min-w-full divide-y divide-gray-200">
                                        <thead className="bg-gray-100">
                                            <tr>
                                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Effective From</th>
                                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">General Citizen Rate</th>
                                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Senior Citizen Rate</th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-100">
                                            {tenor.historical_rates
                                                .sort((a, b) => new Date(b.effective_from).getTime() - new Date(a.effective_from).getTime()) // Sort by most recent
                                                .map((rate) => (
                                                    <tr key={rate.id}>
                                                        <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-700">
                                                            {moment.utc(rate.effective_from).tz('Asia/Kolkata').format('DD MMM YYYY')}
                                                        </td>
                                                        <td className="px-4 py-2 whitespace-nowrap text-sm text-teal-600 font-medium">
                                                            {rate.general_citizen_rate > 0 ? `${rate.general_citizen_rate.toFixed(2)}%` : '-'}
                                                        </td>
                                                        <td className="px-4 py-2 whitespace-nowrap text-sm text-blue-600 font-medium">
                                                            {rate.senior_citizen_rate > 0 ? `${rate.senior_citizen_rate.toFixed(2)}%` : '-'}
                                                        </td>
                                                    </tr>
                                                ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-600 text-center py-4">No historical rates available for this bank.</p>
                    )}
                </div>
            </div>
        </div>
    );
};


// --- Main Page Component ---
const FixedDepositPage = () => {
    const [fdData, setFdData] = useState<CategorizedFdData>({
        top20: [], public: [], private: [], smallfinance: [], postoffice: [],
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedBanksForComparison, setSelectedBanksForComparison] = useState<BankDisplayData[]>([]);
    const [showComparisonModal, setShowComparisonModal] = useState(false);
    const [bankForHistorical, setBankForHistorical] = useState<BankDisplayData | null>(null);


    useEffect(() => {
        const fetchFdRates = async () => {
            try {
                // Ensure your API URL is correct here. If running locally, it might be http://localhost:8000/fds/
                // Based on your saved info, the URL is http://localhost:8000/fds/
                const response = await fetch('https://0r24ppfh-8000.inc1.devtunnels.ms/fds/');
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const rawData: RawBankData[] = await response.json();
                const transformed = transformBankData(rawData);
                // Add static Post Office data if not fetched via API or if empty
                if (transformed.postoffice.length === 0) {
                    transformed.postoffice = BANK_DATA_STATIC.postoffice;
                }
                setFdData(transformed);
            } catch (e: any) {
                console.error("Failed to fetch FD rates:", e);
                setError(`Failed to load FD rates: ${e.message}. Please try again later.`);
                // Fallback to static Post Office data even if API fails for others
                setFdData(prev => ({
                    ...prev,
                    postoffice: BANK_DATA_STATIC.postoffice // Ensure static PO data is always present if general fetch fails
                }));
            } finally {
                setLoading(false);
            }
        };

        fetchFdRates();
    }, []);

    const toggleCompareBank = (bankToToggle: BankDisplayData) => {
        setSelectedBanksForComparison(prevSelected => {
            const isAlreadySelected = prevSelected.some(bank => bank.id === bankToToggle.id);
            if (isAlreadySelected) {
                return prevSelected.filter(bank => bank.id !== bankToToggle.id);
            } else {
                if (prevSelected.length < 2) { // Allow up to 2 banks for comparison
                    return [...prevSelected, bankToToggle];
                }
                return prevSelected; // If 2 banks already selected and this isn't one of them, do nothing
            }
        });
    };

    const handleViewHistorical = (bank: BankDisplayData) => {
        setBankForHistorical(bank);
    };

    const closeHistoricalModal = () => {
        setBankForHistorical(null);
    };


    useEffect(() => {
        // Automatically show modal when 2 banks are selected
        if (selectedBanksForComparison.length === 2) {
            setShowComparisonModal(true);
        } else if (selectedBanksForComparison.length < 2) {
            // If banks are deselected and fall below 2, close modal if open
            setShowComparisonModal(false);
        }
    }, [selectedBanksForComparison]);


    return (
        <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
            <Header />
            <main className="max-w-7xl mx-auto py-8 px-4 md:px-8 lg:px-16">
                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-8" role="alert">
                        <strong className="font-bold">Error:</strong>
                        <span className="block sm:inline"> {error}</span>
                    </div>
                )}
                <section id="interest-rates" className="mb-12">
                    <InterestRatesTable
                        categorizedFdData={fdData}
                        loading={loading}
                        selectedBanks={selectedBanksForComparison}
                        toggleCompareBank={toggleCompareBank}
                        onViewHistorical={handleViewHistorical}
                    />
                </section>

                {selectedBanksForComparison.length > 0 && (
                    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-teal-700 text-white py-3 px-6 rounded-full shadow-lg z-40 flex items-center gap-4">
                        <Info className="w-5 h-5" />
                        <span>{selectedBanksForComparison.length} bank(s) selected for comparison.</span>
                        <button
                            onClick={() => setShowComparisonModal(true)}
                            className="bg-white text-teal-700 px-4 py-2 rounded-full font-medium hover:bg-teal-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={selectedBanksForComparison.length < 2}
                        >
                            Compare Now ({selectedBanksForComparison.length}/2)
                        </button>
                    </div>
                )}

                {showComparisonModal && (
                    <ComparisonModal
                        selectedBanks={selectedBanksForComparison}
                        onClose={() => {
                            setShowComparisonModal(false);
                            setSelectedBanksForComparison([]); // Clear selection when modal closes
                        }}
                    />
                )}

                {bankForHistorical && (
                    <HistoricalRatesModal
                        bank={bankForHistorical}
                        onClose={closeHistoricalModal}
                    />
                )}

                <section id="fd-types" className="mb-12 bg-white p-6 md:p-8 rounded-xl shadow-lg">
                    <div className="flex items-center mb-6">
                        <FileText className="w-8 h-8 text-blue-600 mr-3" />
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Types of Fixed Deposits</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {FD_TYPES.map((type) => (
                            <div key={type.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow duration-200">
                                <div className="flex items-center text-blue-700 mb-3">
                                    <type.icon className="w-6 h-6 mr-3" />
                                    <h3 className="text-xl font-semibold">{type.name}</h3>
                                </div>
                                <p className="text-gray-600 mb-4">{type.description}</p>
                                <details className="text-sm text-gray-700">
                                    <summary className="cursor-pointer text-blue-600 hover:text-blue-800 font-medium flex items-center">
                                        Learn More <ChevronDown className="w-4 h-4 ml-1" />
                                    </summary>
                                    <p className="mt-2">{type.details}</p>
                                </details>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="benefits" className="mb-12 bg-white p-6 md:p-8 rounded-xl shadow-lg">
                    <div className="flex items-center mb-6">
                        <CheckCircle className="w-8 h-8 text-green-600 mr-3" />
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Benefits of Fixed Deposits</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {BENEFITS.map((benefit, index) => (
                            <div key={index} className="flex flex-col items-center text-center p-4 border border-gray-200 rounded-lg">
                                <benefit.icon className="w-10 h-10 text-green-500 mb-3" />
                                <h3 className="text-lg font-semibold text-gray-800 mb-2">{benefit.title}</h3>
                                <p className="text-gray-600 text-sm">{benefit.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="features" className="mb-12 bg-white p-6 md:p-8 rounded-xl shadow-lg">
                    <div className="flex items-center mb-6">
                        <Info className="w-8 h-8 text-purple-600 mr-3" />
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Key Features of FD</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {FEATURES.map((feature, index) => (
                            <div key={index} className="flex flex-col items-center text-center p-4 border border-gray-200 rounded-lg">
                                <feature.icon className="w-10 h-10 text-purple-500 mb-3" />
                                <h3 className="text-lg font-semibold text-gray-800 mb-2">{feature.title}</h3>
                                <p className="text-gray-600 text-sm">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="faqs" className="mb-12 bg-white p-6 md:p-8 rounded-xl shadow-lg">
                    <div className="flex items-center mb-6">
                        <Info className="w-8 h-8 text-orange-600 mr-3" />
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Frequently Asked Questions</h2>
                    </div>
                    <div className="space-y-4">
                        {FAQS.map((faq, index) => (
                            <details key={index} className="group border border-gray-200 rounded-lg p-4">
                                <summary className="flex justify-between items-center cursor-pointer text-lg font-medium text-gray-800">
                                    {faq.q}
                                    <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform duration-200" />
                                </summary>
                                <p className="mt-2 text-gray-600 leading-relaxed">{faq.a}</p>
                            </details>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
};

export default FixedDepositPage;