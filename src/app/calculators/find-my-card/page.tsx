'use client';

import React, { useState } from 'react';
//import { CreditCard, Star, Shield, Plane, Coffee, Car, Film, Wallet, Home, Phone, ArrowRight, Search, Calculator, User, DollarSign, ShoppingBag, Fuel, MapPin, Gamepad2, Smartphone, Zap, Baby, PiggyBank, Globe, Award, Tv } from 'lucide-react';
import {
  CreditCard, Star, Shield, Plane, Coffee, Car, Film, Wallet, Home, Phone,
  ArrowRight, Search, Calculator, User, DollarSign, ShoppingBag, Fuel, MapPin,
  Gamepad2, Smartphone, Zap, Baby, PiggyBank, Globe, Award, Tv, Check, X,
  BarChart3, ArrowUpDown, Sparkles, Brain
} from 'lucide-react';
interface FullUserInput {
  age: number;
  monthly_income: number;
  employment_status: string;
  credit_score: number;
  primary_card_usage_purpose?: string;
  existing_credit_cards: number;
  grocery_spend: number;
  fuel_spend: number;
  dining_spend: number;
  online_shopping_spend: number;
  utility_bills_spend: number;
  ott_spend: number;
  international_travel_frequency?: string;
  interested_in_travel_insurance: boolean;
  prefer_airport_lounge_access: boolean;
  want_fuel_surcharge_waiver: boolean;
  need_emi_conversion: boolean;
  use_digital_wallets_frequently: boolean;
  city_tier?: number;
  family_members?: number;
  vehicle_ownership?: string;
  home_ownership: boolean;
}

interface CardRecommendation {
  card_id: number;
  card_name: string;
  bank: string;
  annual_fee: number;
  reward_rate: string;
  type: string;
  best_for: string[];
  features: string[];
  score: number;
  estimated_monthly_reward_inr: number;
  reasons: string[];

  // Additional properties needed for comparison
  joining_bonus?: number;
  annual_fee_waiver?: string;
  min_income?: number;
  min_age?: number;
  credit_score_req?: number;
  rewards?: {
    grocery?: string;
    fuel?: string;
    dining?: string;
    online_shopping?: string;
    utility_bills?: string;
    ott_subscriptions?: string;
    international?: string;
  };
  special_benefits?: {
    airport_lounge?: string | boolean;
    travel_insurance?: string | boolean;
    fuel_waiver?: string | boolean;
    movie_discounts?: string | boolean;
    concierge?: string | boolean;
  };
}


const CreditCardRecommender = () => {
  const [formData, setFormData] = useState({
    age: '',
    monthly_income: '',
    employment_status: '',
    credit_score: '',
    international_traveller: '',
    spend_pattern: '',
    likes_lounge_access: '',
    wants_fuel_benefits: '',
    movie_buff_or_ott_user: '',
    dines_out_often: '',
    wants_emi_feature: '',
    wallet_user: '',
    frequent_rent_or_nps_user: '',
    interested_in_insurance: '',
    wants_concierge: '',
    monthly_grocery_spend: '',
    monthly_fuel_spend: '',
    monthly_dining_spend: '',
    monthly_online_shopping: '',
    monthly_utility_bills: '',
    travel_frequency: '',
    preferred_reward_type: '',
    card_usage_purpose: '',
    existing_cards_count: '',
    annual_income_range: '',
    city_tier: '',
    family_members: '',
    owns_vehicle: '',
    home_ownership: '',
    investment_experience: '',
    monthly_ott_spend: ''
  });

  const [recommendations, setRecommendations] = useState<CardRecommendation[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showComparison, setShowComparison] = useState(false);
  const [selectedCardsForComparison, setSelectedCardsForComparison] = useState([]);

  const updateFormData = (key: string, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const mapToBackend = (): FullUserInput => {
    const mapIncome: Record<string, number> = {
      'below-25k': 20000,
      '25k-50k': 37500,
      '50k-100k': 75000,
      '100k-200k': 150000,
      'above-200k': 250000
    };
    const mapAge: Record<string, number> = {
      '18-25': 22,
      '26-35': 30,
      '36-45': 40,
      '46-60': 53,
      '60+': 65
    };
    const mapCredit: Record<string, number> = {
      excellent: 800,
      good: 725,
      fair: 675,
      poor: 625,
      unknown: 650
    };
    const mapSpend: Record<string, number> = {
      low: 3000,
      medium: 8000,
      high: 15000,
      'very-high': 30000
    };
    const mapOtt: Record<string, number> = {
      low: 300,
      medium: 800,
      high: 2000,
      'very-high': 3000
    };
    const yesNo = (val: string) => val === 'yes';

    return {
      age: mapAge[formData.age] || 18,
      monthly_income: mapIncome[formData.monthly_income] || 0,
      employment_status: formData.employment_status,
      credit_score: mapCredit[formData.credit_score] || 650,
      primary_card_usage_purpose: formData.card_usage_purpose || undefined,
      existing_credit_cards: parseInt(formData.existing_cards_count) || 0,
      grocery_spend: mapSpend[formData.monthly_grocery_spend] || 0,
      fuel_spend: mapSpend[formData.monthly_fuel_spend] || 0,
      dining_spend: mapSpend[formData.monthly_dining_spend] || 0,
      online_shopping_spend: mapSpend[formData.monthly_online_shopping] || 0,
      utility_bills_spend: mapSpend[formData.monthly_utility_bills] || 0,
      ott_spend: mapOtt[formData.monthly_ott_spend] || 0,
      international_travel_frequency: formData.international_traveller || undefined,
      interested_in_travel_insurance: yesNo(formData.interested_in_insurance),
      prefer_airport_lounge_access: yesNo(formData.likes_lounge_access),
      want_fuel_surcharge_waiver: yesNo(formData.wants_fuel_benefits),
      need_emi_conversion: yesNo(formData.wants_emi_feature),
      use_digital_wallets_frequently: yesNo(formData.wallet_user),
      city_tier: formData.city_tier ? parseInt(formData.city_tier.replace('tier-', '')) : undefined,
      family_members: formData.family_members ? parseInt(formData.family_members) : 0,
      vehicle_ownership: formData.owns_vehicle || undefined,
      home_ownership: formData.home_ownership === 'owned'
    };
  };

  const generateRecommendations = async () => {
    if (!isFormComplete()) return;
    setLoading(true);
    try {
      const payload = mapToBackend();
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/recommend`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      // console.log("Status:", res.status);
      // console.log("Headers:", Object.fromEntries(res.headers.entries()));

      // if (!res.ok) throw new Error(`Server error: ${res.status}`);

      // // Get raw text first
      // const rawText = await res.text();
      // console.log("Raw Response Text:", rawText);
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const data: CardRecommendation[] = await res.json();
      setRecommendations(data);
      setShowResults(true);
    } catch (err) {
      console.error('Error fetching recommendations:', err);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      age: '', monthly_income: '', employment_status: '', credit_score: '',
      international_traveller: '', spend_pattern: '', likes_lounge_access: '',
      wants_fuel_benefits: '', movie_buff_or_ott_user: '', dines_out_often: '',
      wants_emi_feature: '', wallet_user: '', frequent_rent_or_nps_user: '',
      interested_in_insurance: '', wants_concierge: '', monthly_grocery_spend: '',
      monthly_fuel_spend: '', monthly_dining_spend: '', monthly_online_shopping: '',
      monthly_utility_bills: '', travel_frequency: '', preferred_reward_type: '',
      card_usage_purpose: '', existing_cards_count: '', annual_income_range: '',
      city_tier: '', family_members: '', owns_vehicle: '', home_ownership: '',
      investment_experience: '', monthly_ott_spend: ''
    });
    setRecommendations([]);
    setShowResults(false);
    setShowComparison(false);
    setSelectedCardsForComparison([]);
  };

  const isFormComplete = () => {
    const essentialFields = ['age', 'monthly_income', 'employment_status', 'credit_score', 'card_usage_purpose'];
    return essentialFields.every(field => formData[field as keyof typeof formData]);
  };
  const toggleCardForComparison = (card) => {
    setSelectedCardsForComparison(prev => {
      const isSelected = prev.some(c => c.card_name === card.card_name);
      if (isSelected) {
        return prev.filter(c => c.card_name !== card.card_name);
      } else if (prev.length < 3) {
        return [...prev, card];
      }
      return prev;
    });
  };

  const showComparisonView = () => {
    if (selectedCardsForComparison.length >= 2) {
      setShowComparison(true);
    }
  };
  // Helper function to get OTT spending estimate
  const getOttSpendingEstimate = () => {
    const spending = formData.monthly_ott_spend;
    if (!spending) return '';

    const estimates = {
      'low': 'Estimated: ₹200-500/month (Netflix Basic/Hotstar)',
      'medium': 'Estimated: ₹500-1,200/month (Multiple platforms)',
      'high': 'Estimated: ₹1,200-2,500/month (Premium subscriptions)',
      'very-high': 'Estimated: ₹2,500+/month (All major platforms + Premium)'
    };

    return estimates[spending] || '';
  };

  // Header component
  const Header = () => {
    return (
      <header className="bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white pt-28 pb-16 px-4 md:px-8 lg:px-16 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full"></div>
          <div className="absolute bottom-10 right-20 w-40 h-40 bg-white rounded-full"></div>
          <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-white rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center mr-4">
              <CreditCard className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
              Compare Credit Cards
            </h1>
          </div>
          <p className="text-lg md:text-xl text-teal-100 max-w-3xl mx-auto">
            Find the perfect credit card by comparing features, rewards, and benefits
          </p>
        </div>
      </header>
    );
  };
  const ComparisonView = () => {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 font-sans antialiased">
        <Header />

        <main className="max-w-7xl mx-auto py-12 px-4 md:py-16 md:px-8 lg:py-20 lg:px-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Card Comparison
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
              Detailed comparison of your selected credit cards
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setShowComparison(false)}
                className="text-blue-600 hover:text-blue-800 font-semibold inline-flex items-center"
              >
                <ArrowRight className="w-4 h-4 mr-1 rotate-180" />
                Back to Results
              </button>
              <button
                onClick={resetForm}
                className="text-gray-600 hover:text-gray-800 font-semibold"
              >
                Start Over
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-teal-600 to-blue-600 text-white p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="font-bold text-lg">Comparison Criteria</div>
                {selectedCardsForComparison.map((card, index) => (
                  <div key={index} className="text-center">
                    <div className="font-bold text-lg">{card.card_name}</div>
                    <div className="text-sm opacity-90">{card.bank}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 border-b border-gray-200">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Basic Information</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 py-3 border-b border-gray-100">
                  <div className="font-semibold text-gray-700">Card Type</div>
                  {selectedCardsForComparison.map((card, index) => (
                    <div key={index} className="text-center">
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                        {card.type}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 py-3 border-b border-gray-100">
                  <div className="font-semibold text-gray-700">Annual Fee</div>
                  {selectedCardsForComparison.map((card, index) => (
                    <div key={index} className="text-center font-semibold text-green-700 ">
                      {card.annual_fee === 0 ? (
                        <span className="text-green-600">FREE</span>
                      ) : (
                        <span>₹{card.annual_fee.toLocaleString()}</span>
                      )}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 py-3 border-b border-gray-100">
                  <div className="font-semibold text-gray-700">Joining Bonus</div>
                  {selectedCardsForComparison.map((card, index) => (
                    <div key={index} className="text-center font-semibold text-gray-600">
                      ₹{card.joining_bonus.toLocaleString()}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 py-3">
                  <div className="font-semibold text-gray-700">Fee Waiver</div>
                  {selectedCardsForComparison.map((card, index) => (
                    <div key={index} className="text-center text-sm text-blue-600">
                      {card.annual_fee_waiver}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 border-b border-gray-200">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <DollarSign className="w-5 h-5 mr-2 text-green-600" />
                Rewards & Cashback
              </h3>
              <div className="space-y-4 font-semibold text-gray-700">
                {[
                  { key: 'grocery', label: 'Grocery & Supermarkets', icon: ShoppingBag, color: 'text-green-600' },
                  { key: 'fuel', label: 'Fuel & Petrol', icon: Fuel, color: 'text-orange-600' },
                  { key: 'dining', label: 'Dining & Restaurants', icon: Coffee, color: 'text-amber-600' },
                  { key: 'online_shopping', label: 'Online Shopping', icon: Smartphone, color: 'text-blue-600' },
                  { key: 'utility_bills', label: 'Utility Bills', icon: Home, color: 'text-purple-600' },
                  { key: 'ott_subscriptions', label: 'OTT Subscriptions', icon: Film, color: 'text-red-600' },
                  { key: 'international', label: 'International Transactions', icon: Globe, color: 'text-teal-600' }
                ].map(({ key, label, icon: Icon, color }) => (
                  <div key={key} className="grid grid-cols-1 md:grid-cols-4 gap-4 py-3 border-b border-gray-100">
                    <div className="font-semibold text-gray-700 flex items-center">
                      <Icon className={`w-4 h-4 mr-2 ${color}`} />
                      {label}
                    </div>
                    {selectedCardsForComparison.map((card, index) => (
                      <div key={index} className="text-center font-medium">
                        {card.rewards[key]}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 border-b border-gray-200">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <Award className="w-5 h-5 mr-2 text-yellow-600" />
                Special Benefits
              </h3>
              <div className="space-y-4 font-semibold text-gray-700 ">
                {[
                  { key: 'airport_lounge', label: 'Airport Lounge Access', icon: Plane },
                  { key: 'travel_insurance', label: 'Travel Insurance', icon: Shield },
                  { key: 'fuel_waiver', label: 'Fuel Surcharge Waiver', icon: Fuel },
                  { key: 'movie_discounts', label: 'Movie & Entertainment', icon: Film },
                  { key: 'concierge', label: 'Concierge Service', icon: Phone }
                ].map(({ key, label, icon: Icon }) => (
                  <div key={key} className="grid grid-cols-1 md:grid-cols-4 gap-4 py-3 border-b border-gray-100">
                    <div className="font-semibold text-gray-700 flex items-center">
                      <Icon className="w-4 h-4 mr-2 text-blue-600" />
                      {label}
                    </div>
                    {selectedCardsForComparison.map((card, index) => (
                      <div key={index} className="text-center">
                        {card.special_benefits[key] ? (
                          <div className="flex items-center justify-center">
                            <Check className="w-4 h-4 text-green-600 mr-1" />
                            <span className="text-sm text-gray-600">{card.special_benefits[key]}</span>
                          </div>
                        ) : (
                          <div className="flex items-center justify-center">
                            <X className="w-4 h-4 text-red-500 mr-1" />
                            <span className="text-sm text-gray-500">Not Available</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <User className="w-5 h-5 mr-2 text-gray-600" />
                Eligibility Requirements
              </h3>
              <div className="space-y-4 font-semibold text-gray-700 ">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 py-3 border-b border-gray-100">
                  <div className="font-semibold text-gray-700">Minimum Income</div>
                  {selectedCardsForComparison.map((card, index) => (
                    <div key={index} className="text-center font-medium">
                      ₹{card.min_income.toLocaleString()}/month
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 py-3 border-b border-gray-100">
                  <div className="font-semibold text-gray-700">Minimum Age</div>
                  {selectedCardsForComparison.map((card, index) => (
                    <div key={index} className="text-center font-medium">
                      {card.min_age} years
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 py-3">
                  <div className="font-semibold text-gray-700">Credit Score Required</div>
                  {selectedCardsForComparison.map((card, index) => (
                    <div key={index} className="text-center font-medium">
                      {card.credit_score_req}+
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  };

  if (showComparison) {
    return <ComparisonView />;
  }

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 font-sans antialiased">
        <Header />

        <main className="max-w-7xl mx-auto py-12 px-4 md:py-16 md:px-8 lg:py-20 lg:px-16">
          <div className="text-center mb-12">
            <div className="inline-flex items-center bg-gradient-to-r from-blue-100 to-purple-100 rounded-full px-4 py-2 mb-4">
              <Sparkles className="w-4 h-4 text-purple-600 mr-2" />
              <span className="text-sm font-semibold text-purple-700">Personally Curated For You</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-700 to-purple-700 bg-clip-text text-transparent mb-4">
              Your Perfect Credit Card Matches
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Based on your unique preferences, here are the cards that will maximize your rewards and benefits
            </p>
            <div className="flex justify-center gap-4 mt-6">
              <button
                onClick={resetForm}
                className="text-blue-600 hover:text-blue-800 font-semibold inline-flex items-center transition-colors"
              >
                <ArrowRight className="w-4 h-4 mr-1 rotate-180" />
                Start Over
              </button>
              {selectedCardsForComparison.length >= 2 && (
                <button
                  onClick={showComparisonView}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-sm flex items-center px-6 py-3 font-semibold hover:scale-105"
                >
                  <BarChart3 className="w-5 h-5 mr-2" />
                  Compare Selected ({selectedCardsForComparison.length})
                </button>
              )}
            </div>
            {selectedCardsForComparison.length > 0 && (
              <div className="mt-4 text-sm text-gray-500 bg-white/50 rounded-full px-4 py-2 inline-block backdrop-blur-sm">
                Select up to 3 cards to compare • {selectedCardsForComparison.length}/3 selected
              </div>
            )}
          </div>

          {recommendations.length === 0 ? (
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CreditCard className="w-12 h-12 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">No Perfect Match Found</h3>
              <p className="text-gray-600 mb-6">
                We couldn't find cards that match all your criteria perfectly. Try adjusting your preferences.
              </p>
              <button
                onClick={resetForm}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200 font-semibold"
              >
                Try Again
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
              {recommendations.map((card, index) => (
                <div
                  key={index}
                  className={`group relative bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl overflow-hidden border transition-all duration-300 hover:scale-105 hover:shadow-2xl ${selectedCardsForComparison.some(c => c.card_name === card.card_name)
                      ? 'border-blue-400 ring-2 ring-blue-200 shadow-blue-100'
                      : 'border-white/30 hover:border-purple-200'
                    }`}
                  style={{
                    minHeight: '480px',
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.9) 100%)'
                  }}
                >


                  {/* Card Header */}
                  <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-teal-600 text-white p-6 pt-12 relative overflow-hidden">
                    {/* Recommended Badge */}
                    <div className="absolute top-4 right-4 z-10">
                      <div className="bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs px-3 py-1 rounded-full font-bold flex items-center shadow-lg">
                        <Star className="w-3 h-3 mr-1 fill-current" />
                        #{index + 1} Pick
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
                    <div className="relative z-10">
                      <h3 className="text-lg font-bold mb-1 leading-tight">{card.card_name}</h3>
                      <p className="text-white/90 text-sm font-medium">{card.bank}</p>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="bg-white/20 rounded-lg px-3 py-1 text-xs font-semibold backdrop-blur-sm">
                          {card.type}
                        </div>
                        <div className="flex items-center text-white/90">
                          <Zap className="w-4 h-4 mr-1" />
                          <span className="text-xs font-semibold">AI Matched</span>
                        </div>
                      </div>
                    </div>

                    {/* Decorative elements */}
                    <div className="absolute -top-6 -right-6 w-24 h-24 bg-white/10 rounded-full"></div>
                    <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-white/5 rounded-full"></div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex flex-col flex-1">
                    {/* Fee and Rewards */}
                    <div className="flex justify-between items-start mb-6">
                      <div className="text-center">
                        <div className="text-xs text-gray-500 font-medium mb-1">Annual Fee</div>
                        <div className={`text-lg font-bold ${card.annual_fee === 0 ? 'text-green-600' : 'text-gray-800'}`}>
                          {card.annual_fee === 0 ? 'FREE' : `₹${card.annual_fee.toLocaleString()}`}
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-xs text-gray-500 font-medium mb-1">Reward Rate</div>
                        <div className="text-lg font-bold text-gradient bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
                          {card.reward_rate}
                        </div>
                      </div>
                    </div>

                    {/* Best For Tags */}
                    <div className="mb-4">
                      <div className="text-xs text-gray-500 font-medium mb-2">Perfect For</div>
                      <div className="flex flex-wrap gap-1">
                        {card.best_for.slice(0, 3).map((use, i) => (
                          <span
                            key={i}
                            className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full font-medium"
                          >
                            {use}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Top Features */}
                    <div className="mb-6 flex-1">
                      <div className="text-xs text-gray-500 font-medium mb-3">Key Benefits</div>
                      <ul className="space-y-2">
                        {card.features.slice(0, 3).map((feature, i) => (
                          <li key={i} className="flex items-start">
                            <div className="bg-gradient-to-br from-green-400 to-teal-500 rounded-full p-0.5 mr-3 mt-0.5">
                              <Check className="w-3 h-3 text-white" />
                            </div>
                            <span className="text-sm text-gray-700 leading-relaxed">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action Button */}
                    <button
                      onClick={() => toggleCardForComparison(card)}
                      className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center transition-all duration-200 ${selectedCardsForComparison.some(c => c.card_name === card.card_name)
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg hover:shadow-xl'
                          : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200 hover:border-gray-300'
                        }`}
                    >
                      {selectedCardsForComparison.some(c => c.card_name === card.card_name) ? (
                        <>
                          <Check className="w-4 h-4 mr-2" />
                          Selected for Comparison
                        </>
                      ) : (
                        <>
                          <ArrowUpDown className="w-4 h-4 mr-2" />
                          Add to Compare
                        </>
                      )}
                    </button>
                  </div>

                  {/* Hover Effect Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-3xl"></div>
                </div>
              ))}
            </div>
          )}

          {/* Selection Process Explanation */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 border border-white/30">
            <div className="text-center mb-8">
              <div className="inline-flex items-center bg-gradient-to-r from-purple-100 to-blue-100 rounded-full px-4 py-2 mb-4">
                <Brain className="w-4 h-4 text-purple-600 mr-2" />
                <span className="text-sm font-semibold text-purple-700">AI-Powered Selection</span>
              </div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-700 to-gray-900 bg-clip-text text-transparent mb-2">
                How We Curated Your Perfect Matches
              </h3>
              <p className="text-gray-600">Our advanced algorithm analyzed your preferences to find these tailored recommendations</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center group">
                <div className="bg-gradient-to-br from-blue-100 to-blue-200 p-4 rounded-2xl mx-auto w-16 h-16 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
                  <Calculator className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="font-bold text-gray-800 mb-2">Smart Spending Analysis</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  We matched cards with maximum rewards in your top spending categories
                </p>
              </div>

              <div className="text-center group">
                <div className="bg-gradient-to-br from-purple-100 to-purple-200 p-4 rounded-2xl mx-auto w-16 h-16 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
                  <User className="w-8 h-8 text-purple-600" />
                </div>
                <h4 className="font-bold text-gray-800 mb-2">Lifestyle Optimization</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Cards selected based on your travel, dining, and entertainment preferences
                </p>
              </div>

              <div className="text-center group">
                <div className="bg-gradient-to-br from-teal-100 to-teal-200 p-4 rounded-2xl mx-auto w-16 h-16 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
                  <Shield className="w-8 h-8 text-teal-600" />
                </div>
                <h4 className="font-bold text-gray-800 mb-2">Eligibility Verified</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  All recommendations match your income, credit score, and eligibility criteria
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    );

    // return (
    //   <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 font-sans antialiased">
    //     <Header />

    //     <main className="max-w-7xl mx-auto py-12 px-4 md:py-16 md:px-8 lg:py-20 lg:px-16">
    //       <div className="text-center mb-12">
    //         <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
    //           Your Personalized Recommendations
    //         </h2>
    //         <p className="text-lg text-gray-600 max-w-2xl mx-auto">
    //           Based on your preferences, here are the best credit cards for you
    //         </p>
    //         <div className="flex justify-center gap-4 mt-6">
    //           <button
    //             onClick={resetForm}
    //             className="text-blue-600 hover:text-blue-800 font-semibold inline-flex items-center"
    //           >
    //             <ArrowRight className="w-4 h-4 mr-1 rotate-180" />
    //             Start Over
    //           </button>
    //           {selectedCardsForComparison.length >= 2 && (
    //             <button
    //               onClick={showComparisonView}
    //               className="bg-white rounded-2xl border border-gray-300 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden text-sm flex items-center px-4 py-2 text-gray-900 font-semibold hover:bg-blue-50"
    //             >
    //               <BarChart3 className="w-5 h-5 mr-2 text-blue-600" />
    //               Compare Selected ({selectedCardsForComparison.length})
    //             </button>
    //           )}


    //         </div>
    //         {selectedCardsForComparison.length > 0 && (
    //           <div className="mt-4 text-sm text-gray-500">
    //             Select up to 3 cards to compare • {selectedCardsForComparison.length}/3 selected
    //           </div>
    //         )}
    //       </div>

    //       {recommendations.length === 0 ? (
    //         <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
    //           <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
    //             <CreditCard className="w-12 h-12 text-blue-600" />
    //           </div>
    //           <h3 className="text-2xl font-bold text-gray-800 mb-3">No Perfect Match Found</h3>
    //           <p className="text-gray-600 mb-6">
    //             We couldn't find cards that match all your criteria perfectly. Try adjusting your preferences.
    //           </p>
    //           <button
    //             onClick={resetForm}
    //             className="bg-gradient-to-r from-blue-600 to-teal-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-teal-700 transition-all duration-200 font-semibold"
    //           >
    //             Try Again
    //           </button>
    //         </div>
    //       ) : (
    //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
    //           {recommendations.map((card, index) => (
    //             <div
    //               key={index}
    //               className={`bg-white rounded-2xl shadow-lg overflow-hidden border-2 transition-all duration-200 ${selectedCardsForComparison.some(c => c.card_name === card.card_name) ? 'border-blue-500 ring-2 ring-blue-200' : 'border-transparent'}`}
    //             >
    //               <div className="bg-gradient-to-r from-blue-600 to-teal-600 text-white p-6">
    //                 <div className="flex justify-between items-start">
    //                   <div>
    //                     <h3 className="text-xl font-bold">{card.card_name}</h3>
    //                     <p className="text-blue-100 text-sm">{card.bank}</p>
    //                   </div>
    //                   <div className="bg-white bg-opacity-20 rounded-lg px-2 py-1 text-xs font-semibold">
    //                     {card.type}
    //                   </div>
    //                 </div>
    //               </div>

    //               <div className="p-6">
    //                 <div className="flex justify-between items-center mb-4">
    //                   <div>
    //                     <div className="text-sm text-gray-700">Annual Fee</div>
    //                     <div className="text-lg font-bold text-gray-700">
    //                       {card.annual_fee === 0 ? 'FREE' : `₹${card.annual_fee}`}
    //                     </div>
    //                   </div>
    //                   <div>
    //                     <div className="text-sm text-gray-500">Reward Rate</div>
    //                     <div className="text-lg font-bold text-green-600">{card.reward_rate}</div>
    //                   </div>
    //                 </div>

    //                 <div className="mb-4">
    //                   <div className="text-sm text-gray-500 mb-2">Best For</div>
    //                   <div className="flex flex-wrap gap-2">
    //                     {card.best_for.slice(0, 3).map((use, i) => (
    //                       <span key={i} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
    //                         {use}
    //                       </span>
    //                     ))}
    //                   </div>
    //                 </div>

    //                 <div className="mb-6">
    //                   <div className="text-sm text-gray-500 mb-2">Top Features</div>
    //                   <ul className="space-y-2">
    //                     {card.features.slice(0, 3).map((feature, i) => (
    //                       <li key={i} className="flex items-start">
    //                         <Check className="w-4 h-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
    //                         <span className="text-sm">{feature}</span>
    //                       </li>
    //                     ))}
    //                   </ul>
    //                 </div>

    //                 <button
    //                   onClick={() => toggleCardForComparison(card)}
    //                   className={`w-full py-2 rounded-lg font-medium flex items-center justify-center ${selectedCardsForComparison.some(c => c.card_name === card.card_name) ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}
    //                 >
    //                   {selectedCardsForComparison.some(c => c.card_name === card.card_name) ? (
    //                     <>
    //                       <Check className="w-4 h-4 mr-2" />
    //                       Selected
    //                     </>
    //                   ) : (
    //                     <>
    //                       <ArrowUpDown className="w-4 h-4 mr-2" />
    //                       Compare
    //                     </>
    //                   )}
    //                 </button>
    //               </div>
    //             </div>
    //           ))}
    //         </div>
    //       )}

    //       <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
    //         <h3 className="text-xl font-bold text-gray-800 mb-6">How We Selected These Cards</h3>
    //         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    //           <div className="flex items-start">
    //             <div className="bg-blue-100 p-3 rounded-lg mr-4">
    //               <Calculator className="w-6 h-6 text-blue-600" />
    //             </div>
    //             <div>
    //               <h4 className="font-semibold text-gray-800 mb-2">Spending Analysis</h4>
    //               <p className="text-gray-600 text-sm">
    //                 We matched cards with high rewards in categories where you spend the most.
    //               </p>
    //             </div>
    //           </div>
    //           <div className="flex items-start">
    //             <div className="bg-teal-100 p-3 rounded-lg mr-4">
    //               <User className="w-6 h-6 text-teal-600" />
    //             </div>
    //             <div>
    //               <h4 className="font-semibold text-gray-800 mb-2">Lifestyle Fit</h4>
    //               <p className="text-gray-600 text-sm">
    //                 Cards were selected based on your travel habits, dining preferences, and lifestyle.
    //               </p>
    //             </div>
    //           </div>
    //           <div className="flex items-start">
    //             <div className="bg-purple-100 p-3 rounded-lg mr-4">
    //               <Shield className="w-6 h-6 text-purple-600" />
    //             </div>
    //             <div>
    //               <h4 className="font-semibold text-gray-800 mb-2">Eligibility</h4>
    //               <p className="text-gray-600 text-sm">
    //                 We ensured recommended cards match your income, credit score, and other requirements.
    //               </p>
    //             </div>
    //           </div>
    //         </div>
    //       </div>
    //     </main>
    //   </div>
    // );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 font-sans antialiased">
      <Header />

      <main className="max-w-5xl mx-auto py-12 px-4 md:py-16 md:px-8 lg:py-20 lg:px-16">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Find Your Perfect Credit Card
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Answer a few questions to get personalized credit card recommendations based on your spending patterns and preferences
            </p>
          </div>

          <form className="space-y-10">
            {/* Essential Information Section */}
            <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-xl p-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <User className="w-6 h-6 mr-3 text-blue-600" />
                Essential Information
              </h3>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-bold text-gray-800 mb-3">Your Age</label>
                  <select
                    value={formData.age}
                    onChange={(e) => updateFormData('age', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select age range</option>
                    <option value="18-25">18-25 years</option>
                    <option value="26-35">26-35 years</option>
                    <option value="36-45">36-45 years</option>
                    <option value="46-60">46-60 years</option>
                    <option value="60+">60+ years</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-gray-800 mb-3">Monthly Income</label>
                  <select
                    value={formData.monthly_income}
                    onChange={(e) => updateFormData('monthly_income', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select income range</option>
                    <option value="below-25k">Below ₹25,000</option>
                    <option value="25k-50k">₹25,000 - ₹50,000</option>
                    <option value="50k-100k">₹50,000 - ₹1,00,000</option>
                    <option value="100k-200k">₹1,00,000 - ₹2,00,000</option>
                    <option value="above-200k">Above ₹2,00,000</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-gray-800 mb-3">Employment Status</label>
                  <select
                    value={formData.employment_status}
                    onChange={(e) => updateFormData('employment_status', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select employment status</option>
                    <option value="salaried">Salaried Employee</option>
                    <option value="self-employed">Self Employed</option>
                    <option value="business">Business Owner</option>
                    <option value="student">Student</option>
                    <option value="retired">Retired</option>
                    <option value="homemaker">Homemaker</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-gray-800 mb-3">Credit Score Range</label>
                  <select
                    value={formData.credit_score}
                    onChange={(e) => updateFormData('credit_score', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select credit score range</option>
                    <option value="excellent">Excellent (750+)</option>
                    <option value="good">Good (700-749)</option>
                    <option value="fair">Fair (650-699)</option>
                    <option value="poor">Poor (Below 650)</option>
                    <option value="unknown">Not Sure</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-gray-800 mb-3">Primary Card Usage Purpose</label>
                  <select
                    value={formData.card_usage_purpose}
                    onChange={(e) => updateFormData('card_usage_purpose', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select primary purpose</option>
                    <option value="cashback">Maximum Cashback & Savings</option>
                    <option value="travel">Travel & International Usage</option>
                    <option value="business">Business Expenses & GST</option>
                    <option value="family">Family & Daily Expenses</option>
                    <option value="premium">Premium Lifestyle & Rewards</option>
                    <option value="student">Student & Credit Building</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-gray-800 mb-3">Existing Credit Cards</label>
                  <select
                    value={formData.existing_cards_count}
                    onChange={(e) => updateFormData('existing_cards_count', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select number of cards</option>
                    <option value="0">None - First Credit Card</option>
                    <option value="1">1 Card</option>
                    <option value="2-3">2-3 Cards</option>
                    <option value="4+">4 or More Cards</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Monthly Spending Patterns Section */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <DollarSign className="w-6 h-6 mr-3 text-blue-600" />
                Monthly Spending Patterns
              </h3>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                    <ShoppingBag className="w-4 h-4 mr-2 text-green-600" />
                    Grocery & Supermarket Spending
                  </label>
                  <select
                    value={formData.monthly_grocery_spend}
                    onChange={(e) => updateFormData('monthly_grocery_spend', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select spending range</option>
                    <option value="low">₹0 - ₹5,000</option>
                    <option value="medium">₹5,000 - ₹15,000</option>
                    <option value="high">₹15,000 - ₹30,000</option>
                    <option value="very-high">Above ₹30,000</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                    <Fuel className="w-4 h-4 mr-2 text-orange-600" />
                    Fuel & Transportation Spending
                  </label>
                  <select
                    value={formData.monthly_fuel_spend}
                    onChange={(e) => updateFormData('monthly_fuel_spend', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select spending range</option>
                    <option value="low">₹0 - ₹3,000</option>
                    <option value="medium">₹3,000 - ₹8,000</option>
                    <option value="high">₹8,000 - ₹15,000</option>
                    <option value="very-high">Above ₹15,000</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                    <Coffee className="w-4 h-4 mr-2 text-amber-600" />
                    Dining & Entertainment Spending
                  </label>
                  <select
                    value={formData.monthly_dining_spend}
                    onChange={(e) => updateFormData('monthly_dining_spend', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select spending range</option>
                    <option value="low">₹0 - ₹3,000</option>
                    <option value="medium">₹3,000 - ₹8,000</option>
                    <option value="high">₹8,000 - ₹15,000</option>
                    <option value="very-high">Above ₹15,000</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                    <ShoppingBag className="w-4 h-4 mr-2 text-blue-600" />
                    Online Shopping Spending
                  </label>
                  <select
                    value={formData.monthly_online_shopping}
                    onChange={(e) => updateFormData('monthly_online_shopping', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select spending range</option>
                    <option value="low">₹0 - ₹5,000</option>
                    <option value="medium">₹5,000 - ₹15,000</option>
                    <option value="high">₹15,000 - ₹30,000</option>
                    <option value="very-high">Above ₹30,000</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                    <Home className="w-4 h-4 mr-2 text-purple-600" />
                    Utility Bills & Rent
                  </label>
                  <select
                    value={formData.monthly_utility_bills}
                    onChange={(e) => updateFormData('monthly_utility_bills', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select spending range</option>
                    <option value="low">₹0 - ₹5,000</option>
                    <option value="medium">₹5,000 - ₹15,000</option>
                    <option value="high">₹15,000 - ₹30,000</option>
                    <option value="very-high">Above ₹30,000</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                    <Film className="w-4 h-4 mr-2 text-red-600" />
                    OTT & Entertainment Subscriptions
                  </label>
                  <select
                    value={formData.monthly_ott_spend}
                    onChange={(e) => updateFormData('monthly_ott_spend', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select spending range</option>
                    <option value="low">₹0 - ₹500</option>
                    <option value="medium">₹500 - ₹1,200</option>
                    <option value="high">₹1,200 - ₹2,500</option>
                    <option value="very-high">Above ₹2,500</option>
                  </select>
                  {formData.monthly_ott_spend && (
                    <p className="mt-2 text-xs text-gray-500">{getOttSpendingEstimate()}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Lifestyle & Preferences Section */}
            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <Globe className="w-6 h-6 mr-3 text-indigo-600" />
                Lifestyle & Preferences
              </h3>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                    <Plane className="w-4 h-4 mr-2 text-teal-600" />
                    International Travel Frequency
                  </label>
                  <select
                    value={formData.international_traveller}
                    onChange={(e) => updateFormData('international_traveller', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select frequency</option>
                    <option value="yes-frequent">Frequent (4+ trips/year)</option>
                    <option value="yes-occasional">Occasional (1-3 trips/year)</option>
                    <option value="yes-rare">Rare (Once every few years)</option>
                    <option value="no">Never/Not interested</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                    <Shield className="w-4 h-4 mr-2 text-green-600" />
                    Interested in Travel Insurance
                  </label>
                  <select
                    value={formData.interested_in_insurance}
                    onChange={(e) => updateFormData('interested_in_insurance', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select preference</option>
                    <option value="yes">Yes, important for me</option>
                    <option value="no">Not necessary</option>
                    <option value="maybe">Nice to have</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                    <Star className="w-4 h-4 mr-2 text-yellow-600" />
                    Prefer Airport Lounge Access
                  </label>
                  <select
                    value={formData.likes_lounge_access}
                    onChange={(e) => updateFormData('likes_lounge_access', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select preference</option>
                    <option value="yes">Yes, important</option>
                    <option value="no">Not necessary</option>
                    <option value="maybe">Nice to have</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                    <Fuel className="w-4 h-4 mr-2 text-orange-600" />
                    Want Fuel Surcharge Waiver
                  </label>
                  <select
                    value={formData.wants_fuel_benefits}
                    onChange={(e) => updateFormData('wants_fuel_benefits', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select preference</option>
                    <option value="yes">Yes, important</option>
                    <option value="no">Not necessary</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                    <Calculator className="w-4 h-4 mr-2 text-blue-600" />
                    Need EMI Conversion Facility
                  </label>
                  <select
                    value={formData.wants_emi_feature}
                    onChange={(e) => updateFormData('wants_emi_feature', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select preference</option>
                    <option value="yes">Yes, frequently use</option>
                    <option value="sometimes">Occasionally useful</option>
                    <option value="no">Never use</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
                    <Wallet className="w-4 h-4 mr-2 text-gray-600" />
                    Use Digital Wallets Frequently
                  </label>
                  <select
                    value={formData.wallet_user}
                    onChange={(e) => updateFormData('wallet_user', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select usage</option>
                    <option value="yes">Yes, very frequently</option>
                    <option value="sometimes">Sometimes</option>
                    <option value="no">Rarely or never</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Additional Information Section */}
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl p-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <MapPin className="w-6 h-6 mr-3 text-blue-600" />
                Additional Information
              </h3>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">City Tier</label>
                  <select
                    value={formData.city_tier}
                    onChange={(e) => updateFormData('city_tier', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select city tier</option>
                    <option value="tier-1">Tier 1 (Metro)</option>
                    <option value="tier-2">Tier 2</option>
                    <option value="tier-3">Tier 3 or Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Family Members</label>
                  <select
                    value={formData.family_members}
                    onChange={(e) => updateFormData('family_members', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select number</option>
                    <option value="1">Single</option>
                    <option value="2-3">2-3 members</option>
                    <option value="4-5">4-5 members</option>
                    <option value="5+">5+ members</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Vehicle Ownership</label>
                  <select
                    value={formData.owns_vehicle}
                    onChange={(e) => updateFormData('owns_vehicle', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select option</option>
                    <option value="car">Own a Car</option>
                    <option value="bike">Own a Bike</option>
                    <option value="both">Own Both</option>
                    <option value="none">Don't Own</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Home Ownership</label>
                  <select
                    value={formData.home_ownership}
                    onChange={(e) => updateFormData('home_ownership', e.target.value)}
                    className="w-full px-4 py-3 block font-bold text-gray-800 mb-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select option</option>
                    <option value="owned">Own Home</option>
                    <option value="rented">Renting</option>
                    <option value="parents">Living with Parents</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex justify-center pt-8">
              <button
                type="button"
                onClick={generateRecommendations}
                disabled={!isFormComplete() || loading}
                className={`px-12 py-4 rounded-xl font-bold text-lg transition-all duration-200 inline-flex items-center ${isFormComplete()
                  ? 'bg-gradient-to-r from-teal-600 to-blue-600 text-white hover:from-teal-700 hover:to-blue-700 shadow-lg hover:shadow-xl'
                  : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  }`}
              >
                {loading ? 'Loading...' : 'Find My Best Cards'}
                <ArrowRight className="w-5 h-5 ml-3" />
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default CreditCardRecommender;