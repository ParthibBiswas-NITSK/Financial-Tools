'use client';

import React, { useState, useEffect } from 'react';

export default function GSTCalculator() {
    const [amount, setAmount] = useState<string>('');
    const [gstRate, setGstRate] = useState<number>(18);
    const [taxType, setTaxType] = useState<'exclusive' | 'inclusive'>('exclusive');
    const [actualAmount, setActualAmount] = useState<number>(0);
    const [gstAmount, setGstAmount] = useState<number>(0);
    const [totalAmount, setTotalAmount] = useState<number>(0);

    const gstRates = [5, 12, 18, 28];

    useEffect(() => {
        calculateGST();
    }, [amount, gstRate, taxType]);

    const calculateGST = () => {
        const inputAmount = parseFloat(amount) || 0;

        if (inputAmount === 0) {
            setActualAmount(0);
            setGstAmount(0);
            setTotalAmount(0);
            return;
        }

        let actual: number;
        let gst: number;
        let total: number;

        if (taxType === 'exclusive') {
            // Amount entered is without GST
            actual = inputAmount;
            gst = (actual * gstRate) / 100;
            total = actual + gst;
        } else {
            // Amount entered is with GST
            total = inputAmount;
            actual = total / (1 + gstRate / 100);
            gst = total - actual;
        }

        setActualAmount(parseFloat(actual.toFixed(2)));
        setGstAmount(parseFloat(gst.toFixed(2)));
        setTotalAmount(parseFloat(total.toFixed(2)));
    };

    const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        if (value === '' || /^\d*\.?\d*$/.test(value)) {
            setAmount(value);
        }
    };

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 2,
        }).format(value);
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
GST Calculator        </h1>
        <p className="text-lg md:text-xl text-teal-100 max-w-3xl mx-auto">
          Smart tools to help you plan loans, investments, savings, and more with precision
        </p>
      </div>
    </header>
            <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-lg shadow-lg p-6 mb-8">

                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Input Section */}
                        <div className="space-y-6">
                            <input
                                type="text"
                                value={amount}
                                onChange={handleAmountChange}
                                placeholder="Enter amount"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg text-gray-900 placeholder-gray-500"
                            />


                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    GST Rate (%)
                                </label>
                                <div className="grid grid-cols-4 gap-2">
                                    {gstRates.map((rate) => (
                                        <button
                                            key={rate}
                                            onClick={() => setGstRate(rate)}
                                            className={`py-2 px-4 rounded-lg font-medium transition-colors ${gstRate === rate
                                                ? 'bg-blue-500 text-white'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                                }`}
                                        >
                                            {rate}%
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Tax Type
                                </label>
                                <div className="grid grid-cols-2 gap-2">
                                    <button
                                        onClick={() => setTaxType('exclusive')}
                                        className={`py-2 px-4 rounded-lg font-medium transition-colors ${taxType === 'exclusive'
                                            ? 'bg-blue-500 text-white'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                            }`}
                                    >
                                        Exclusive
                                    </button>
                                    <button
                                        onClick={() => setTaxType('inclusive')}
                                        className={`py-2 px-4 rounded-lg font-medium transition-colors ${taxType === 'inclusive'
                                            ? 'bg-blue-500 text-white'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                            }`}
                                    >
                                        Inclusive
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Results Section */}
                        <div className="space-y-4">
                            <div className="bg-gray-50 rounded-lg p-4">
                                <div className="text-sm text-gray-600">Actual Amount</div>
                                <div className="text-2xl font-bold text-gray-800">
                                    {formatCurrency(actualAmount)}
                                </div>
                            </div>

                            <div className="bg-blue-50 rounded-lg p-4">
                                <div className="text-sm text-blue-600">GST Amount ({gstRate}%)</div>
                                <div className="text-2xl font-bold text-blue-800">
                                    {formatCurrency(gstAmount)}
                                </div>
                            </div>

                            <div className="bg-green-50 rounded-lg p-4">
                                <div className="text-sm text-green-600">Total Amount</div>
                                <div className="text-2xl font-bold text-green-800">
                                    {formatCurrency(totalAmount)}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Information Section */}
                <div className="bg-white rounded-lg shadow-lg p-6">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">
                        About GST - Goods and Services Tax
                    </h2>
                    <p className="text-gray-600 mb-6">
                        GST is an indirect tax that came into effect in India on July 1, 2017.
                        It is levied on goods and services and has replaced other indirect taxes.
                    </p>

                    <div className="grid md:grid-cols-2 gap-6">
                        {/* GST Rates Section */}
                        <div>
                            <h3 className="text-lg font-semibold text-gray-800 mb-3">
                                GST Rates in India
                            </h3>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                                    <span className="font-medium text-gray-900 flex-1">Essential items</span>
                                    <span className="bg-gray-600 text-white px-3 py-1 rounded-full text-sm font-medium min-w-[50px] text-center">0%</span>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                                    <span className="font-medium text-gray-900 flex-1">Basic necessities</span>
                                    <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium min-w-[50px] text-center">5%</span>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                                    <span className="font-medium text-gray-900 flex-1">Standard items</span>
                                    <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium min-w-[50px] text-center">12%</span>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                                    <span className="font-medium text-gray-900 flex-1">Most goods</span>
                                    <span className="bg-blue-700 text-white px-3 py-1 rounded-full text-sm font-medium min-w-[50px] text-center">18%</span>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                                    <span className="font-medium text-gray-900 flex-1">Luxury items</span>
                                    <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium min-w-[50px] text-center">28%</span>
                                </div>
                            </div>
                        </div>

                        {/* Types of GST Section */}
                        <div>
                            <h3 className="text-lg font-semibold text-gray-800 mb-3">
                                Types of GST
                            </h3>
                            <div className="space-y-3">
                                <div className="p-3 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                                    <div className="font-medium text-sm text-gray-800">CGST</div>
                                    <div className="text-xs text-gray-600">
                                        Central GST for intra-state transactions
                                    </div>
                                </div>
                                <div className="p-3 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                                    <div className="font-medium text-sm text-gray-800">SGST</div>
                                    <div className="text-xs text-gray-600">
                                        State GST for intra-state transactions
                                    </div>
                                </div>
                                <div className="p-3 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                                    <div className="font-medium text-sm text-gray-800">IGST</div>
                                    <div className="text-xs text-gray-600">
                                        Integrated GST for inter-state transactions
                                    </div>
                                </div>
                                <div className="p-3 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                                    <div className="font-medium text-sm text-gray-800">UTGST</div>
                                    <div className="text-xs text-gray-600">
                                        Union Territory GST for UT transactions
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                
            </div>
        </div>
        </div >
    );
}