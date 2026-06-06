"use client";
import LoadingSpinner from '@/components/ui/Loading';
import { Disclosure } from '@headlessui/react';
import { ChevronDownIcon } from '@heroicons/react/20/solid';
import { useState, useRef, useEffect, useMemo } from "react";
import { useQuery } from '@tanstack/react-query';
import { fetchCards } from '@/lib/api';

type Card = {
  id: number;
  name: string;
  issuer: string;
  issuing_bank_name?: string;
  annual_fee?: string;
  base_reward_rate?: string;
  employment_status?: string;
  other?: string[];
  image?: string;
  rating?: number;
  comments_and_description?: string;
  cash_withdrawal_fee?: string;
  interest_rate_apr?: string;
  reward_cap?: string;
  card_network?: string;
  card_type?: string;
  joining_fee?: string;
  online_spends_reward?: string;
  minimum_age?: number;
  processing_fee?: string;
  credit_limit?: string;
  foreign_transaction_fee?: string;
  late_payment_fee?: string;
  overlimit_fee?: string;
  balance_transfer_fee?: string;
  fuel_surcharge_waiver?: boolean;
  welcome_bonus?: string;
  milestone_benefits?: string[];
  insurance_coverage?: string[];
  lounge_access?: string;
  concierge_service?: boolean;
  created_at?: string;
  updated_at?: string;
  // Additional fields for transformed data
  rewards?: string;
  eligibility?: string;
  benefits?: string[];
  highlightFeature?: string;
  cardNetwork?: string;
  cardType?: string;
  interestRate?: string;
  creditLimit?: string;
  joiningFee?: string;
  cashback?: string;
  minAge?: number;
  processingFee?: string;
};

type FilterValues = {
  issuer: string;
  cardNetwork: string;
  cardType: string;
  annualFee: string;
  joiningFee: string;
  processingFee: string;
  interestRate: string;
  creditLimit: string;
  rewards: string;
  benefits: string;
  eligibility: string;
  minAge: string;
  income: string;
  creditScore: string;
  employmentStatus: string;
  suitableFor: string;
  cashback: string;
};

function getCardNameFromURL(url: string): string {
  try {
    const parts = url.split('/');
    const filename = parts.filter(Boolean).pop();
    if (!filename) return 'Unnamed Card';

    const decoded = decodeURIComponent(filename);
    const withoutExtension = decoded.replace(/\.(jpg|jpeg|png|webp)$/i, '');

    const name = withoutExtension
      .split(/[-_]+/)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ')
      .trim();

    return name || 'Unnamed Card';
  } catch (err) {
    return 'Unnamed Card';
  }
}

function transformCard(cardFromApi: any): Card {
  const imageUrl = cardFromApi.image;
  const nameFromImage = imageUrl ? getCardNameFromURL(imageUrl) : '';
  
  return {
    id: cardFromApi.id,
    name: cardFromApi.name || nameFromImage || "Unnamed Card",
    issuer: cardFromApi.issuer || cardFromApi.issuing_bank_name || "Unknown Issuer",
    issuing_bank_name: cardFromApi.issuing_bank_name || cardFromApi.issuer,
    annual_fee: cardFromApi.annual_fee?.toString() || "N/A",
    base_reward_rate: cardFromApi.base_reward_rate || "N/A",
    rewards: cardFromApi.base_reward_rate || "N/A",
    employment_status: cardFromApi.employment_status,
    eligibility: cardFromApi.employment_status || "N/A",
    other: cardFromApi.other || [],
    benefits: cardFromApi.other || [],
    image: cardFromApi.image,
    rating: cardFromApi.rating || 4,
    comments_and_description: cardFromApi.comments_and_description,
    highlightFeature: cardFromApi.comments_and_description || "",
    cash_withdrawal_fee: cardFromApi.cash_withdrawal_fee || "",
    processing_fee: cardFromApi.processing_fee || cardFromApi.cash_withdrawal_fee || "",
    processingFee: cardFromApi.processing_fee || cardFromApi.cash_withdrawal_fee || "",
    interest_rate_apr: cardFromApi.interest_rate_apr?.toString(),
    interestRate: cardFromApi.interest_rate_apr?.toString() || "",
    reward_cap: cardFromApi.reward_cap,
    creditLimit: cardFromApi.reward_cap || "",
    card_network: cardFromApi.card_network,
    cardNetwork: cardFromApi.card_network,
    card_type: cardFromApi.card_type,
    cardType: cardFromApi.card_type,
    joining_fee: cardFromApi.joining_fee?.toString(),
    joiningFee: cardFromApi.joining_fee?.toString(),
    online_spends_reward: cardFromApi.online_spends_reward,
    cashback: cardFromApi.online_spends_reward || "",
    minimum_age: cardFromApi.minimum_age,
    minAge: cardFromApi.minimum_age || 18,
    // Additional fields
    foreign_transaction_fee: cardFromApi.foreign_transaction_fee,
    late_payment_fee: cardFromApi.late_payment_fee,
    overlimit_fee: cardFromApi.overlimit_fee,
    balance_transfer_fee: cardFromApi.balance_transfer_fee,
    fuel_surcharge_waiver: cardFromApi.fuel_surcharge_waiver,
    welcome_bonus: cardFromApi.welcome_bonus,
    milestone_benefits: cardFromApi.milestone_benefits || [],
    insurance_coverage: cardFromApi.insurance_coverage || [],
    lounge_access: cardFromApi.lounge_access,
    concierge_service: cardFromApi.concierge_service,
    created_at: cardFromApi.created_at,
    updated_at: cardFromApi.updated_at,
  };
}

export default function CreditCardComparison() {
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [expandedCard, setExpandedCard] = useState<number | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("newest");
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(12);
  
  const [filters, setFilters] = useState<FilterValues>({
    issuer: "",
    cardNetwork: "",
    cardType: "",
    annualFee: "",
    joiningFee: "",
    processingFee: "",
    interestRate: "",
    creditLimit: "",
    rewards: "",
    benefits: "",
    eligibility: "",
    minAge: "",
    income: "",
    creditScore: "",
    employmentStatus: "",
    suitableFor: "",
    cashback: "",
  });

  const clearFilters = () => {
    setFilters({
      issuer: "",
      cardNetwork: "",
      cardType: "",
      annualFee: "",
      joiningFee: "",
      processingFee: "",
      interestRate: "",
      creditLimit: "",
      rewards: "",
      benefits: "",
      eligibility: "",
      minAge: "",
      income: "",
      creditScore: "",
      employmentStatus: "",
      suitableFor: "",
      cashback: "",
    });
    setSearchQuery("");
    setFilterCategory("all");
    setSortBy("newest");
  };

  const {
    data: rawCards,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["credit-cards"],
    queryFn: fetchCards,
  });

  // ✅ Transform data
  const CARDS: Card[] = rawCards?.map(transformCard) ?? [];

  const toggleCard = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((cardId) => cardId !== id) : [...prev, id]
    );
  };

  const toggleExpand = (id: number) => {
    setExpandedCard((prev) => (prev === id ? null : id));
  };

  const maxCompare = 3;

  const handleFilterChange = (filterName: keyof FilterValues, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [filterName]: value
    }));
  };

  const handleRadioFilterChange = (filterName: keyof FilterValues, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [filterName]: value
    }));
  };

  const filteredCards = useMemo(() => {
    return CARDS.filter((card) => {
      let categoryMatch = true;
      if (filterCategory === "premium") {
        categoryMatch = parseInt(card.annual_fee?.replace(/[₹,]/g, "") || "0") > 2000;
      } else if (filterCategory === "entry") {
        categoryMatch = parseInt(card.annual_fee?.replace(/[₹,]/g, "") || "0") <= 1000;
      } else if (filterCategory === "travel") {
        categoryMatch = card.highlightFeature?.includes("Travel") ||
          (card.benefits || []).some((b: string) => b.toLowerCase().includes("travel") || b.toLowerCase().includes("lounge"));
      }

      const searchMatch = card.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        card.issuer.toLowerCase().includes(searchQuery.toLowerCase());
      
      const issuerMatch = !filters.issuer || card.issuer === filters.issuer;
      const networkMatch = !filters.cardNetwork || card.cardNetwork === filters.cardNetwork;
      const typeMatch = !filters.cardType || card.cardType === filters.cardType;
      const ageMatch = !filters.minAge || (card.minAge && card.minAge >= parseInt(filters.minAge));
      const cashbackMatch = !filters.cashback || (card.cashback && card.cashback.includes(filters.cashback));
      const joiningFeeMatch = !filters.joiningFee || (card.joiningFee && parseInt(card.joiningFee.replace(/[₹,]/g, "")) <= parseInt(filters.joiningFee));
      const processingFeeMatch = !filters.processingFee || (card.processingFee && parseInt(card.processingFee.replace(/[₹,]/g, "")) <= parseInt(filters.processingFee));
      const interestRateMatch = !filters.interestRate || (card.interestRate && parseFloat(card.interestRate) <= parseFloat(filters.interestRate));
      const creditLimitMatch = !filters.creditLimit || (card.creditLimit && parseInt(card.creditLimit.replace(/[₹,]/g, "")) >= parseInt(filters.creditLimit));
      const rewardsMatch = !filters.rewards || (card.rewards && parseFloat(card.rewards) >= parseFloat(filters.rewards));
      const benefitsMatch = !filters.benefits || (card.benefits || []).some((b: string) => b.toLowerCase().includes(filters.benefits.toLowerCase()));
      const eligibilityMatch = !filters.eligibility || (card.eligibility && card.eligibility.toLowerCase().includes(filters.eligibility.toLowerCase()));
      const incomeMatch = !filters.income; // Need to add income field to Card type if needed
      const creditScoreMatch = !filters.creditScore; // Need to add creditScore field to Card type if needed
      const employmentMatch = !filters.employmentStatus || (card.eligibility && card.eligibility.toLowerCase().includes(filters.employmentStatus.toLowerCase()));
      const suitableMatch = !filters.suitableFor; // Need to add suitableFor field to Card type if needed

      let feeMatch = true;
      if (filters.annualFee === "low") {
        feeMatch = parseInt(card.annual_fee?.replace(/[₹,]/g, "") || "0") <= 1000;
      } else if (filters.annualFee === "medium") {
        feeMatch = parseInt(card.annual_fee?.replace(/[₹,]/g, "") || "0") > 1000 && parseInt(card.annual_fee?.replace(/[₹,]/g, "") || "0") <= 5000;
      } else if (filters.annualFee === "high") {
        feeMatch = parseInt(card.annual_fee?.replace(/[₹,]/g, "") || "0") > 5000;
      }

      return (
        categoryMatch &&
        searchMatch &&
        issuerMatch &&
        networkMatch &&
        typeMatch &&
        ageMatch &&
        cashbackMatch &&
        feeMatch &&
        joiningFeeMatch &&
        processingFeeMatch &&
        interestRateMatch &&
        creditLimitMatch &&
        rewardsMatch &&
        benefitsMatch &&
        eligibilityMatch &&
        incomeMatch &&
        creditScoreMatch &&
        employmentMatch &&
        suitableMatch
      );
    });
  }, [CARDS, filterCategory, searchQuery, filters]);

  const sortedCards = useMemo(() => {
    return [...filteredCards].sort((a, b) => {
      const dateA = new Date(a.created_at || a.updated_at || 0).getTime();
      const dateB = new Date(b.created_at || b.updated_at || 0).getTime();
      return sortBy === "newest" ? dateB - dateA : dateA - dateB;
    });
  }, [filteredCards, sortBy]);

  const paginatedCards = sortedCards.slice(0, currentPage * itemsPerPage);
  const canLoadMore = sortedCards.length > paginatedCards.length;

  const selectedCards = CARDS.filter((card) => selectedIds.includes(card.id));

  const FEATURES = useMemo(() => {
    if (selectedCards.length === 0) return [];
    const keys = Object.keys(selectedCards[0]);
    return keys.map(key => ({
      key,
      label: key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
    }));
  }, [selectedCards]);

  const clearAll = () => {
    setSelectedIds([]);
    setFilters({
      issuer: "",
      cardNetwork: "",
      cardType: "",
      annualFee: "",
      joiningFee: "",
      processingFee: "",
      interestRate: "",
      creditLimit: "",
      rewards: "",
      benefits: "",
      eligibility: "",
      minAge: "",
      income: "",
      creditScore: "",
      employmentStatus: "",
      suitableFor: "",
      cashback: "",
    });
    setSearchQuery("");
    setFilterCategory("all");
  };

  const issuers = [...new Set(CARDS.map((card) => card.issuer))];
  const cardNetworks = [...new Set(CARDS.map((card) => card.cardNetwork).filter(Boolean))];
  const cardTypes = [...new Set(CARDS.map((card) => card.cardType).filter(Boolean))];

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="text-yellow-400">★</span>);
    }
    if (hasHalfStar) {
      stars.push(<span key="half" className="text-yellow-400">☆</span>);
    }
    for (let i = stars.length; i < 5; i++) {
      stars.push(<span key={i + 10} className="text-gray-300">☆</span>);
    }
    return stars;
  };

  // Ref for comparison section
  const comparisonRef = useRef<HTMLDivElement>(null);

  const handleSeeComparison = () => {
    if (comparisonRef.current) {
      comparisonRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (isError) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600">Error Loading Cards</h2>
          <p className="text-gray-600 mt-2">{(error as Error).message}</p>
          <button 
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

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
            Compare Credit Cards
          </h1>
          <p className="text-lg md:text-xl text-teal-100 max-w-3xl mx-auto">
            Find the perfect credit card by comparing features, rewards, and benefits
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-4 md:p-3">
        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <input
              type="text"
              id="search"
              placeholder="Search by card name or issuer..."
              className="block w-full pl-10 pr-3 py-4 border border-gray-700 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-lg text-gray-900"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>

        {/* Search and Filter Section */}
        <div className="mb-8 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-md p-6 border border-gray-100">
          {/* Filter Dropdowns */}
          <div className="space-y-4">
            {/* Quick Filters Header */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-gray-800 tracking-wide">Filters</h3>
              <div className="flex gap-4 items-center">
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value)}
                  className="text-sm border border-gray-300 rounded-lg px-2 py-1 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  aria-label="Sort cards"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                </select>
                <button
                  onClick={clearAll}
                  className="text-sm font-semibold text-teal-600 hover:text-teal-700 hover:underline"
                  aria-label="Clear all filters"
                >
                  CLEAR ALL
                </button>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-4 mt-4"></div>
            
            {/* Filter Groups */}
            <div className="flex flex-wrap gap-6 items-start">
              {/* Card Types Filter */}
              <div className="flex flex-col min-w-[200px]">
                <Disclosure>
                  {({ open }) => (
                    <>
                      <Disclosure.Button 
                        className="flex items-center justify-between w-full text-left text-sm font-semibold text-gray-700 py-1.5 px-2 bg-gray-100 hover:bg-gray-200 rounded-lg"
                        aria-expanded={open}
                        aria-controls="card-types-filter"
                      >
                        <span>CARD TYPES</span>
                        <ChevronDownIcon className={`${open ? 'transform rotate-180' : ''} h-5 w-5 text-gray-400`} />
                      </Disclosure.Button>
                      <Disclosure.Panel id="card-types-filter" className="pl-2">
                        <div className="space-y-2">
                          {[
                            { value: "all", label: "All Cards" },
                            { value: "premium", label: "Premium Cards" },
                            { value: "entry", label: "Entry Level" },
                            { value: "travel", label: "Travel Cards" }
                          ].map(option => (
                            <div key={option.value} className="flex items-center">
                              <input
                                type="radio"
                                id={`type-${option.value}`}
                                name="card-type"
                                checked={filterCategory === option.value}
                                onChange={() => setFilterCategory(option.value)}
                                className="h-4 w-4 text-teal-600 focus:ring-2 focus:ring-teal-400 border-gray-300 rounded-sm"
                              />
                              <label htmlFor={`type-${option.value}`} className="ml-2 text-sm text-gray-800">
                                {option.label}
                              </label>
                            </div>
                          ))}
                        </div>
                      </Disclosure.Panel>
                    </>
                  )}
                </Disclosure>
              </div>

              {/* Bank/Issuer Filter */}
              <div className="flex flex-col min-w-[200px]">
                <Disclosure>
                  {({ open }) => (
                    <>
                      <Disclosure.Button 
                        className="flex items-center justify-between w-full text-left text-sm font-semibold text-gray-700 py-1.5 px-2 bg-gray-100 hover:bg-gray-200 rounded-lg"
                        aria-expanded={open}
                        aria-controls="issuer-filter"
                      >
                        <span>BANK/ISSUER</span>
                        <ChevronDownIcon className={`${open ? 'transform rotate-180' : ''} h-5 w-5 text-gray-400`} />
                      </Disclosure.Button>
                      <Disclosure.Panel id="issuer-filter" className="pt-2">
                        <div className="space-y-2 max-h-60 overflow-y-auto">
                          {issuers.map(issuer => (
                            <div key={issuer} className="flex items-center">
                              <input
                                type="checkbox"
                                id={`issuer-${issuer}`}
                                checked={filters.issuer === issuer}
                                onChange={() => handleFilterChange("issuer", filters.issuer === issuer ? "" : issuer)}
                                className="h-4 w-4 text-teal-600 focus:ring-2 focus:ring-teal-400 border-gray-300 rounded-sm"
                              />
                              <label htmlFor={`issuer-${issuer}`} className="ml-2 text-sm text-gray-800 truncate">
                                {issuer}
                              </label>
                            </div>
                          ))}
                        </div>
                      </Disclosure.Panel>
                    </>
                  )}
                </Disclosure>
              </div>

              {/* Card Network Filter */}
              <div className="flex flex-col min-w-[200px]">
                <Disclosure>
                  {({ open }) => (
                    <>
                      <Disclosure.Button 
                        className="flex items-center justify-between w-full text-left text-sm font-semibold text-gray-700 py-1.5 px-2 bg-gray-100 hover:bg-gray-200 rounded-lg"
                        aria-expanded={open}
                        aria-controls="network-filter"
                      >
                        <span>CARD NETWORK</span>
                        <ChevronDownIcon className={`${open ? 'transform rotate-180' : ''} h-5 w-5 text-gray-400`} />
                      </Disclosure.Button>
                      <Disclosure.Panel id="network-filter" className="pt-2">
                        <div className="space-y-2">
                          {cardNetworks.filter(Boolean).map(network => (
                            <div key={network} className="flex items-center">
                              <input
                                type="checkbox"
                                id={`network-${network}`}
                                checked={filters.cardNetwork === network}
                                onChange={() => handleFilterChange("cardNetwork", filters.cardNetwork === network ? "" : network)}
                                className="h-4 w-4 text-teal-600 focus:ring-2 focus:ring-teal-400 border-gray-300 rounded-sm"
                              />
                              <label htmlFor={`network-${network}`} className="ml-2 text-sm text-gray-800">
                                {network}
                              </label>
                            </div>
                          ))}
                        </div>
                      </Disclosure.Panel>
                    </>
                  )}
                </Disclosure>
              </div>

              {/* Annual Fee Filter */}
              <div className="flex flex-col min-w-[200px]">
                <Disclosure>
                  {({ open }) => (
                    <>
                      <Disclosure.Button 
                        className="flex items-center justify-between w-full text-left text-sm font-semibold text-gray-700 py-1.5 px-2 bg-gray-100 hover:bg-gray-200 rounded-lg"
                        aria-expanded={open}
                        aria-controls="fee-filter"
                      >
                        <span>ANNUAL FEE</span>
                        <ChevronDownIcon className={`${open ? 'transform rotate-180' : ''} h-5 w-5 text-gray-400`} />
                      </Disclosure.Button>
                      <Disclosure.Panel id="fee-filter" className="pt-2">
                        <div className="space-y-2">
                          {[
                            { value: "", label: "Any Fee" },
                            { value: "low", label: "Low (≤ ₹1000)" },
                            { value: "medium", label: "Medium (₹1001 - ₹5000)" },
                            { value: "high", label: "High (> ₹5000)" }
                          ].map(option => (
                            <div key={option.value} className="flex items-center">
                              <input
                                type="radio"
                                id={`fee-${option.value}`}
                                name="annual-fee"
                                checked={filters.annualFee === option.value}
                                onChange={() => handleRadioFilterChange("annualFee", option.value)}
                                className="h-4 w-4 text-teal-600 focus:ring-2 focus:ring-teal-400 border-gray-300 rounded-sm"
                              />
                              <label htmlFor={`fee-${option.value}`} className="ml-2 text-sm text-gray-800">
                                {option.label}
                              </label>
                            </div>
                          ))}
                        </div>
                      </Disclosure.Panel>
                    </>
                  )}
                </Disclosure>
              </div>

              {/* Cashback Filter */}
              <div className="flex flex-col min-w-[200px]">
                <Disclosure>
                  {({ open }) => (
                    <>
                      <Disclosure.Button 
                        className="flex items-center justify-between w-full text-left text-sm font-semibold text-gray-700 py-1.5 px-2 bg-gray-100 hover:bg-gray-200 rounded-lg"
                        aria-expanded={open}
                        aria-controls="cashback-filter"
                      >
                        <span>CASHBACK</span>
                        <ChevronDownIcon className={`${open ? 'transform rotate-180' : ''} h-5 w-5 text-gray-400`} />
                      </Disclosure.Button>
                      <Disclosure.Panel id="cashback-filter" className="pt-2">
                        <div className="space-y-2">
                          {[
                            { value: "", label: "Any Cashback" },
                            { value: "1%", label: "1% or more" },
                            { value: "2%", label: "2% or more" },
                            { value: "5%", label: "5% or more" },
                            { value: "10%", label: "10% or more" }
                          ].map(option => (
                            <div key={option.value} className="flex items-center">
                              <input
                                type="radio"
                                id={`cashback-${option.value}`}
                                name="cashback"
                                checked={filters.cashback === option.value}
                                onChange={() => handleRadioFilterChange("cashback", option.value)}
                                className="h-4 w-4 text-teal-600 focus:ring-2 focus:ring-teal-400 border-gray-300 rounded-sm"
                              />
                              <label htmlFor={`cashback-${option.value}`} className="ml-2 text-sm text-gray-800">
                                {option.label}
                              </label>
                            </div>
                          ))}
                        </div>
                      </Disclosure.Panel>
                    </>
                  )}
                </Disclosure>
              </div>

              {/* Age Filter */}
              <div className="flex flex-col min-w-[200px]">
                <Disclosure>
                  {({ open }) => (
                    <>
                      <Disclosure.Button 
                        className="flex items-center justify-between w-full text-left text-sm font-semibold text-gray-700 py-1.5 px-2 bg-gray-100 hover:bg-gray-200 rounded-lg"
                        aria-expanded={open}
                        aria-controls="age-filter"
                      >
                        <span>AGE</span>
                        <ChevronDownIcon className={`${open ? 'transform rotate-180' : ''} h-5 w-5 text-gray-400`} />
                      </Disclosure.Button>
                      <Disclosure.Panel id="age-filter" className="pt-2">
                        <div className="space-y-2">
                          {[
                            { value: "", label: "Any Age" },
                            { value: "18", label: "18 and above" },
                            { value: "21", label: "21 and above" },
                            { value: "25", label: "25 and above" }
                          ].map(option => (
                            <div key={option.value} className="flex items-center">
                              <input
                                type="radio"
                                id={`age-${option.value}`}
                                name="age"
                                checked={filters.minAge === option.value}
                                onChange={() => handleRadioFilterChange("minAge", option.value)}
                                className="h-4 w-4 text-teal-600 focus:ring-2 focus:ring-teal-400 border-gray-300 rounded-sm"
                              />
                              <label htmlFor={`age-${option.value}`} className="ml-2 text-sm text-gray-800">
                                {option.label}
                              </label>
                            </div>
                          ))}
                        </div>
                      </Disclosure.Panel>
                    </>
                  )}
                </Disclosure>
              </div>

              {/* Eligibility Filter */}
              <div className="flex flex-col min-w-[200px]">
                <Disclosure>
                  {({ open }) => (
                    <>
                      <Disclosure.Button 
                        className="flex items-center justify-between w-full text-left text-sm font-semibold text-gray-700 py-1.5 px-2 bg-gray-100 hover:bg-gray-200 rounded-lg"
                        aria-expanded={open}
                        aria-controls="eligibility-filter"
                      >
                        <span>ELIGIBILITY</span>
                        <ChevronDownIcon className={`${open ? 'transform rotate-180' : ''} h-5 w-5 text-gray-400`} />
                      </Disclosure.Button>
                      <Disclosure.Panel id="eligibility-filter" className="pt-2">
                        <div className="space-y-2">
                          {[
                            { value: "", label: "Any Eligibility" },
                            { value: "employed", label: "Employed" },
                            { value: "self-employed", label: "Self-Employed" },
                            { value: "student", label: "Student" }
                          ].map(option => (
                            <div key={option.value} className="flex items-center">
                              <input
                                type="radio"
                                id={`eligibility-${option.value}`}
                                name="eligibility"
                                checked={filters.eligibility === option.value}
                                onChange={() => handleRadioFilterChange("eligibility", option.value)}
                                className="h-4 w-4 text-teal-600 focus:ring-2 focus:ring-teal-400 border-gray-300 rounded-sm"
                              />
                              <label htmlFor={`eligibility-${option.value}`} className="ml-2 text-sm text-gray-800">
                                {option.label}
                              </label>
                            </div>
                          ))}
                        </div>
                      </Disclosure.Panel>
                    </>
                  )}
                </Disclosure>
              </div>
            </div>
          </div>
        </div>

        {/* Cards Grid */}
        {isLoading ? (
          <LoadingSpinner label="Loading credit cards..." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {paginatedCards.map((card) => (
              <article
                key={card.id}
                className={`bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden text-sm ${selectedIds.includes(card.id)
                  ? "ring-2 ring-blue-300"
                  : ""
                  }`}
              >
                {/* Header Image Section */}
                <div className="relative w-full h-28 bg-gradient-to-r from-blue-50 to-purple-50 flex items-center justify-center">
                  <img
                    src={card.image}
                    alt={`${card.name} image`}
                    className="h-20 object-contain"
                  />
                  <div className="absolute top-2 right-2 px-2 py-1 rounded-md bg-gradient-to-r from-blue-600 to-purple-600 text-white text-[10px] font-semibold shadow-sm">
                    {card.issuer}
                  </div>
                </div>

                {/* Info Section */}
                <div className="p-4 space-y-2 border-b border-gray-100">
                  {card.highlightFeature && (
                    <div className="inline-block bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded-full">
                      {card.highlightFeature}
                    </div>
                  )}

                  <h2 className="text-base font-semibold text-gray-800 leading-snug">{card.name}</h2>

                  {card.rating && (
                    <div className="flex items-center gap-2">
                      <div className="flex">{renderStars(card.rating)}</div>
                      <span className="text-gray-600 text-xs font-medium">{card.rating}</span>
                    </div>
                  )}
                </div>

                {/* Summary Info */}
                <div className="px-4 py-3 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Annual Fee:</span>
                    <span className="font-semibold text-gray-800">{card.annual_fee}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Credit Limit:</span>
                    <span className="font-semibold text-gray-800">{card.creditLimit}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Eligibility:</span>
                    <span className="text-gray-700">{card.eligibility}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Rewards:</span>
                    <span className="text-gray-700">{card.rewards}</span>
                  </div>
                </div>

                {/* Expandable Details */}
                <div className="px-4 pb-3">
                  <button
                    onClick={() => toggleExpand(card.id)}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1"
                    aria-expanded={expandedCard === card.id}
                    aria-controls={`card-details-${card.id}`}
                  >
                    {expandedCard === card.id ? "Hide Details" : "View Details"}
                    <span className={`transform transition-transform ${expandedCard === card.id ? 'rotate-180' : ''}`}>▼</span>
                  </button>

                  {expandedCard === card.id && (
                    <div id={`card-details-${card.id}`} className="mt-3 pt-3 space-y-2 border-t border-gray-100 text-sm text-gray-700">
                      <div><strong>Processing Fee:</strong> {card.processingFee}</div>
                      <div><strong>Interest Rate:</strong> {card.interestRate}</div>
                      <div><strong>Card Network:</strong> {card.cardNetwork}</div>
                      <div><strong>Cashback:</strong> {card.cashback || "N/A"}</div>
                      <div>
                        <strong>Key Benefits:</strong>
                        <ul className="mt-1 list-disc list-inside space-y-1">
                          {(card.benefits || []).map((benefit, idx) => (
                            <li key={idx}>{benefit}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>

                {/* Compare Button */}
                <div className="px-4 pb-4 pt-2">
                  <button
                    onClick={() => toggleCard(card.id)}
                    disabled={selectedIds.length >= maxCompare && !selectedIds.includes(card.id)}
                    className={`w-full py-2 rounded-lg font-medium transition-all duration-200 ${selectedIds.includes(card.id)
                      ? "bg-gradient-to-r from-red-500 to-pink-600 text-white hover:from-red-600 hover:to-pink-700"
                      : selectedIds.length >= maxCompare
                        ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                        : "bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700"
                      }`}
                  >
                    {selectedIds.includes(card.id) ? "Remove from Comparison" : "Add to Compare"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Load More Button */}
        {canLoadMore && (
          <div className="flex justify-center mt-6">
            <button
              onClick={() => setCurrentPage(currentPage + 1)}
              className="px-6 py-2 bg-teal-600 text-white rounded-lg font-semibold hover:bg-teal-700 transition"
            >
              Load More
            </button>
          </div>
        )}

        {/* Empty State when no cards match filters */}
        {filteredCards.length === 0 && !isLoading && (
          <div className="text-center py-12 bg-white rounded-xl shadow-sm">
            <div className="max-w-md mx-auto">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                No Cards Found
              </h3>
              <p className="text-gray-600 mb-4">
                We couldn't find any cards matching your current filters. Try adjusting your search criteria.
              </p>
              <button
                onClick={clearAll}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          </div>
        )}

        {/* Comparison Table */}
        {selectedCards.length > 0 && (
          <section aria-labelledby="comparison-results" className="mb-10" ref={comparisonRef}>
            {/* Floating See Comparison Button */}
            {selectedCards.length >= 2 && (
              <button
                onClick={handleSeeComparison}
                className="fixed bottom-8 right-8 z-50 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-full shadow-lg font-bold text-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 flex items-center gap-2 animate-bounce"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
                See Comparison
              </button>
            )}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white p-3">
                <h2 id="comparison-results" className="text-2xl font-bold">
                  Side-by-Side Comparison
                </h2>
                <p className="text-blue-100 mt-1">Compare selected cards feature by feature</p>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <caption className="sr-only">Credit card comparison table</caption>
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="p-4 text-left font-bold text-gray-800 border-r border-gray-200">
                        Features
                      </th>
                      {selectedCards.map((card) => (
                        <th
                          key={card.id}
                          className="p-4 text-center font-bold text-gray-800 border-r border-gray-200 last:border-r-0"
                          scope="col"
                        >
                          <div className="space-y-1">
                            <div className="font-bold text-lg">{card.name}</div>
                            {card.rating && (
                              <div className="flex justify-center items-center gap-1">
                                <div className="flex text-sm">{renderStars(card.rating)}</div>
                                <span className="text-gray-700 text-sm">{card.rating}</span>
                              </div>
                            )}
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {FEATURES.map((feature, index) => (
                      <tr key={feature.key} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                        <th scope="row" className="p-4 font-semibold text-gray-800 text-left border-r border-gray-200">
                          {feature.label}
                        </th>
                        {selectedCards.map((card) => (
                          <td key={`${card.id}-${feature.key}`} className="p-4 text-center border-r border-gray-200 last:border-r-0">
                            {feature.key === 'benefits' ? (
                              <div className="space-y-1">
                                {(card.benefits || []).map((benefit, idx) => (
                                  <div key={idx} className="flex items-center justify-center gap-2">
                                    <span className="text-green-500 text-sm">✓</span>
                                    <span className="text-gray-800 text-sm">{benefit}</span>
                                  </div>
                                ))}
                              </div>
                            ) : feature.key === 'annual_fee' ? (
                              <span className="font-bold text-gray-800 text-lg">
                                {card[feature.key as keyof Card] as string}
                              </span>
                            ) : (
                              <span className="text-gray-800">
                                {card[feature.key as keyof Card] as string || "N/A"}
                              </span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}
        
        {/* Empty State for comparison */}
        {selectedCards.length === 0 && filteredCards.length > 0 && !isLoading && (
          <div className="text-center py-12 bg-white rounded-xl shadow-sm">
            <div className="max-w-md mx-auto">
              <div className="text-6xl mb-4">💳</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Start Your Comparison
              </h3>
              <p className="text-gray-600 mb-4">
                Select 2 or more credit cards to compare their features, benefits, and find the best match for your needs.
              </p>
              <div className="text-sm text-gray-500">
                {filteredCards.length} cards available for selection
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}