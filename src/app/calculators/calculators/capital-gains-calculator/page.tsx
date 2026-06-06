'use client';

import React, { useState, useEffect } from 'react';

interface CalculationResult {
    capitalGain: number;
    exemption: number;
    taxableGain: number;
    tax: number;
    isLongTerm: boolean;
}

export default function CapitalGainsCalculator() {
    const [purchasePrice, setPurchasePrice] = useState<string>('');
    const [salePrice, setSalePrice] = useState<string>('');
    const [purchaseDate, setPurchaseDate] = useState<string>('');
    const [saleDate, setSaleDate] = useState<string>('');
    const [assetType, setAssetType] = useState<'equity' | 'property' | 'other'>('equity');
    const [quantity, setQuantity] = useState<string>('1');

    const [result, setResult] = useState<CalculationResult>({
        capitalGain: 0,
        exemption: 0,
        taxableGain: 0,
        tax: 0,
        isLongTerm: false
    });

    const [holdingPeriod, setHoldingPeriod] = useState<number>(0);

    const assetTypes = [
        { value: 'equity', label: 'Listed Equity Shares / Equity Mutual Funds' },
        { value: 'property', label: 'Real Estate / Gold / Debt Funds' },
        { value: 'other', label: 'Other Assets' }
    ];

    useEffect(() => {
        calculateCapitalGains();
    }, [purchasePrice, salePrice, purchaseDate, saleDate, assetType, quantity]);

    const calculateHoldingPeriod = (purchaseDate: string, saleDate: string): number => {
        if (!purchaseDate || !saleDate) return 0;
        const purchase = new Date(purchaseDate);
        const sale = new Date(saleDate);
        const diffTime = Math.abs(sale.getTime() - purchase.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return Math.floor(diffDays / 365.25 * 12); // in months
    };

    const isLongTerm = (holdingMonths: number, assetType: string): boolean => {
        if (assetType === 'equity') return holdingMonths > 12;
        return holdingMonths > 24;
    };

    const calculateCapitalGains = () => {
        const purchaseAmount = parseFloat(purchasePrice) * parseFloat(quantity || '1');
        const saleAmount = parseFloat(salePrice) * parseFloat(quantity || '1');

        if (!purchaseAmount || !saleAmount || !purchaseDate || !saleDate) {
            setResult({
                capitalGain: 0,
                exemption: 0,
                taxableGain: 0,
                tax: 0,
                isLongTerm: false
            });
            setHoldingPeriod(0);
            return;
        }

        const holdingMonths = calculateHoldingPeriod(purchaseDate, saleDate);
        setHoldingPeriod(holdingMonths);

        const capitalGain = saleAmount - purchaseAmount;
        const longTerm = isLongTerm(holdingMonths, assetType);

        let exemption = 0;
        let taxRate = 0;

        if (longTerm) {
            if (assetType === 'equity') {
                exemption = Math.min(capitalGain, 125000); // Rs 1.25 lakh exemption for LTCG
                taxRate = 12.5; // 12.5% tax rate
            } else if (assetType === 'property') {
                taxRate = 12.5; // 12.5% without indexation
            } else {
                taxRate = 12.5; // 12.5% for other assets
            }
        } else {
            if (assetType === 'equity') {
                taxRate = 20; // 20% for STCG on equity
            } else {
                taxRate = 30; // Assuming 30% slab rate for other STCG
            }
        }

        const taxableGain = Math.max(capitalGain - exemption, 0);
        const tax = (taxableGain * taxRate) / 100;

        setResult({
            capitalGain,
            exemption,
            taxableGain,
            tax,
            isLongTerm: longTerm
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
            minimumFractionDigits: 2,
        }).format(value);
    };

    const formatHoldingPeriod = (months: number) => {
        if (months < 12) return `${months} months`;
        const years = Math.floor(months / 12);
        const remainingMonths = months % 12;
        return remainingMonths > 0 ? `${years} years ${remainingMonths} months` : `${years} years`;
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4">
              <header className="bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white pt-28 pb-16 px-4 md:px-8 lg:px-16 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full"></div>
        <div className="absolute bottom-10 right-20 w-40 h-40 bg-white rounded-full"></div>
        <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-white rounded-full"></div>
      </div>
      
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight">
 Capital Gains Tax Calculator       </h1>
        <p className="text-lg md:text-xl text-teal-100 max-w-3xl mx-auto">
                        Calculate LTCG and STCG Tax on your investments
        </p>
      </div>
    </header>
            <div className="max-w-6xl mx-auto">
                <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            
                    

                    <div className="grid lg:grid-cols-2 gap-8">
                        {/* Input Section */}
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Asset Type
                                </label>
                                <select
                                    value={assetType}
                                    onChange={(e) => setAssetType(e.target.value as 'equity' | 'property' | 'other')}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                                >
                                    {assetTypes.map((type) => (
                                        <option key={type.value} value={type.value}>
                                            {type.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Purchase Price (₹)
                                    </label>
                                    <input
                                        type="text"
                                        value={purchasePrice}
                                        onChange={(e) => handleNumberInput(e.target.value, setPurchasePrice)}
                                        placeholder="Enter purchase price"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg text-gray-900 placeholder-gray-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Sale Price (₹)
                                    </label>
                                    <input
                                        type="text"
                                        value={salePrice}
                                        onChange={(e) => handleNumberInput(e.target.value, setSalePrice)}
                                        placeholder="Enter sale price"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg text-gray-900 placeholder-gray-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Quantity
                                </label>
                                <input
                                    type="text"
                                    value={quantity}
                                    onChange={(e) => handleNumberInput(e.target.value, setQuantity)}
                                    placeholder="Enter quantity"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg text-gray-900 placeholder-gray-500"
                                />
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Purchase Date
                                    </label>
                                    <input
                                        type="date"
                                        value={purchaseDate}
                                        onChange={(e) => setPurchaseDate(e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg text-gray-900"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Sale Date
                                    </label>
                                    <input
                                        type="date"
                                        value={saleDate}
                                        onChange={(e) => setSaleDate(e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg text-gray-900"
                                    />
                                </div>
                            </div>

                            {holdingPeriod > 0 && (
                                <div className="p-4 bg-blue-50 rounded-lg">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-blue-800 font-medium">Holding Period:</span>
                                        <span className="text-sm text-blue-900 font-semibold">
                                            {formatHoldingPeriod(holdingPeriod)}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between mt-2">
                                        <span className="text-sm text-blue-800 font-medium">Gain Type:</span>
                                        <span className={`text-sm font-semibold px-2 py-1 rounded ${result.isLongTerm ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
                                            }`}>
                                            {result.isLongTerm ? 'Long Term' : 'Short Term'}
                                        </span>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Results Section */}
                        <div className="space-y-6">
                            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg p-6">
                                <h3 className="text-xl font-semibold mb-4">
                                    {result.isLongTerm ? 'Long Term Capital Gains' : 'Short Term Capital Gains'}
                                </h3>
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center">
                                        <span className="text-blue-100">Capital Gain</span>
                                        <span className="font-semibold text-lg">{formatCurrency(result.capitalGain)}</span>
                                    </div>
                                    {result.isLongTerm && assetType === 'equity' && (
                                        <div className="flex justify-between items-center">
                                            <span className="text-blue-100">Exemption (Max: ₹1,25,000)</span>
                                            <span className="font-semibold">{formatCurrency(result.exemption)}</span>
                                        </div>
                                    )}
                                    <div className="flex justify-between items-center">
                                        <span className="text-blue-100">Taxable Capital Gain</span>
                                        <span className="font-semibold">{formatCurrency(result.taxableGain)}</span>
                                    </div>
                                    <div className="border-t border-blue-400 pt-3">
                                        <div className="flex justify-between items-center">
                                            <span className="text-blue-100">
                                                Capital Gains Tax @ {result.isLongTerm ? (assetType === 'equity' ? '12.5%' : '12.5%') : (assetType === 'equity' ? '20%' : '30%')}
                                            </span>
                                            <span className="font-bold text-xl">{formatCurrency(result.tax)}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Summary Table */}
                            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                                <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
                                    <h4 className="font-semibold text-gray-800">Calculation Summary</h4>
                                </div>
                                <div className="p-4 space-y-3">
                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div className="space-y-2">
                                            <div className="flex justify-between">
                                                <span className="text-gray-600">Purchase Value:</span>
                                                <span className="font-medium text-gray-900">
                                                    {formatCurrency((parseFloat(purchasePrice) || 0) * (parseFloat(quantity) || 1))}
                                                </span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-gray-600">Sale Value:</span>
                                                <span className="font-medium text-gray-900">
                                                    {formatCurrency((parseFloat(salePrice) || 0) * (parseFloat(quantity) || 1))}
                                                </span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-gray-600">Total Gain/Loss:</span>
                                                <span className={`font-medium ${result.capitalGain >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                                    {formatCurrency(result.capitalGain)}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <div className="flex justify-between">
                                                <span className="text-gray-600">Asset Type:</span>
                                                <span className="font-medium text-gray-900">
                                                    {assetTypes.find(t => t.value === assetType)?.label.split('/')[0].trim()}
                                                </span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-gray-600">Gain Type:</span>
                                                <span className={`font-medium ${result.isLongTerm ? 'text-green-600' : 'text-orange-600'}`}>
                                                    {result.isLongTerm ? 'Long Term' : 'Short Term'}
                                                </span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-gray-600">Tax Liability:</span>
                                                <span className="font-medium text-red-600">{formatCurrency(result.tax)}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Information Section */}
                <div className="bg-white rounded-lg shadow-lg p-6">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">
                        About Capital Gains Tax
                    </h2>
                    <p className="text-gray-600 mb-6">
                        Capital gains tax is levied on the profit earned from the sale of capital assets such as shares,
                        mutual funds, real estate, gold, and other investments. The tax rate depends on the holding period
                        and type of asset.
                    </p>

                    <div className="grid md:grid-cols-2 gap-6">
                        {/* Holding Period Classification */}
                        <div>
                            <h3 className="text-lg font-semibold text-gray-800 mb-3">
                                Holding Period Classification
                            </h3>
                            <div className="space-y-3">
                                <div className="p-3 bg-white border border-gray-200 rounded-lg shadow-sm">
                                    <div className="font-medium text-sm text-gray-800">Listed Equity Shares</div>
                                    <div className="text-xs text-gray-600 mt-1">
                    Short Term: ≤ 1 year | Long Term: {'>'} 1 year
                                    </div>
                                </div>
                                <div className="p-3 bg-white border border-gray-200 rounded-lg shadow-sm">
                                    <div className="font-medium text-sm text-gray-800">Equity Mutual Funds</div>
                                    <div className="text-xs text-gray-600 mt-1">
                    Short Term: ≤ 1 year | Long Term: {'>'} 1 year
                                    </div>
                                </div>
                                <div className="p-3 bg-white border border-gray-200 rounded-lg shadow-sm">
                                    <div className="font-medium text-sm text-gray-800">Real Estate & Other Assets</div>
                                    <div className="text-xs text-gray-600 mt-1">
                    Short Term: ≤ 2 years | Long Term: {'>'} 2 years
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Tax Rates */}
                        <div>
                            <h3 className="text-lg font-semibold text-gray-800 mb-3">
                                Tax Rates (FY 2025-26)
                            </h3>
                            <div className="space-y-3">
                                <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                                    <div className="font-medium text-sm text-green-800">LTCG - Equity & Equity MF</div>
                                    <div className="text-xs text-green-600 mt-1">
                                        12.5% (Exemption: ₹1,25,000 per year)
                                    </div>
                                </div>
                                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                                    <div className="font-medium text-sm text-blue-800">STCG - Equity & Equity MF</div>
                                    <div className="text-xs text-blue-600 mt-1">
                                        20% (No exemption)
                                    </div>
                                </div>
                                <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                                    <div className="font-medium text-sm text-orange-800">LTCG - Other Assets</div>
                                    <div className="text-xs text-orange-600 mt-1">
                                        12.5% without indexation
                                    </div>
                                </div>
                                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                                    <div className="font-medium text-sm text-red-800">STCG - Other Assets</div>
                                    <div className="text-xs text-red-600 mt-1">
                                        As per income tax slab rates
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Example Section */}
                    <div className="mt-8 p-6 bg-white border border-gray-200 rounded-lg shadow-md">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Example Calculation</h3>
                        <p className="text-sm text-gray-800 mb-6">
                            <strong>Scenario:</strong> You purchased 100 shares of XYZ Company at ₹1,000 per share in May 2022.
                            You sold all shares at ₹1,800 per share in January 2025.
                        </p>
                        <div className="grid md:grid-cols-2 gap-6 text-sm">
                            <div className="space-y-3">
                                <div className="flex justify-between">
                                    <span className="text-gray-700">Purchase Value:</span>
                                    <span className="font-semibold text-gray-900">₹1,00,000</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-700">Sale Value:</span>
                                    <span className="font-semibold text-gray-900">₹1,80,000</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-700">Capital Gain:</span>
                                    <span className="font-semibold text-green-600">₹80,000</span>
                                </div>
                            </div>
                            <div className="space-y-3">
                                <div className="flex justify-between">
                                    <span className="text-gray-700">Holding Period:</span>
                                    <span className="font-semibold text-gray-900">2 years 8 months (Long Term)</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-700">Exemption:</span>
                                    <span className="font-semibold text-gray-900">₹80,000 (within ₹1,25,000)</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-700">Tax Payable:</span>
                                    <span className="font-semibold text-green-600">₹0</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
}