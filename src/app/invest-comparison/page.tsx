
'use client';
import { useQuery } from '@tanstack/react-query';
import { fetchSchemes } from '@/lib/api';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import LoadingSpinner from '@/components/ui/Loading';
import {
  Building,
  Home,
  LandPlot,
  PiggyBank,
  Banknote,
  HandCoins,
  CalendarDays,
  ShieldCheck,
  Percent,
  ArrowRight,
  Search,
} from 'lucide-react';

interface Scheme {
  id: string;
  icon: keyof typeof iconMap;
  name: string;
  description: string;
  interest_rate: string;
  tenure: string;
  category: 'post-office' | 'tax-saving' | 'senior' | 'child' | 'general';
  link: string;
}

const iconMap = {
  LandPlot,
  Banknote,
  CalendarDays,
  PiggyBank,
  HandCoins,
  ShieldCheck,
  Percent,
};

const categories = [
  { id: 'all', name: 'All Schemes', icon: PiggyBank },
  { id: 'post-office', name: 'Post Office', icon: Banknote },
  { id: 'tax-saving', name: 'Tax Saving', icon: Percent },
  { id: 'senior', name: 'Senior Citizen', icon: ShieldCheck },
  { id: 'child', name: 'Child/SSY', icon: HandCoins },
  { id: 'general', name: 'General Savings', icon: CalendarDays },
];

const Header: React.FC = () => (
  <header className="bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white pt-28 pb-16 px-4 md:px-8 lg:px-16 relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-full opacity-10">
      <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full"></div>
      <div className="absolute bottom-10 right-20 w-40 h-40 bg-white rounded-full"></div>
      <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-white rounded-full"></div>
    </div>
    <div className="max-w-7xl mx-auto text-center relative z-10">
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight">
        Investment & Savings Schemes
      </h1>
      <p className="text-lg md:text-xl text-teal-100 max-w-3xl mx-auto">
        Explore top government-backed and fixed-income schemes for secure and smart investing
      </p>
    </div>
  </header>
);

const SchemeCard: React.FC<Scheme> = ({ icon, name, description, interest_rate, tenure, link }) => {
  const router = useRouter();
  const Icon = iconMap[icon] || PiggyBank;

  return (
    <div
      onClick={() => router.push(link)}
      className="bg-white p-6 md:p-8 rounded-xl shadow-md hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 flex flex-col items-start h-full cursor-pointer"
    >
      <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-teal-400 to-blue-100 rounded-full flex items-center justify-center mb-4 md:mb-6 shadow-md">
        <Icon className="text-blue-600 w-8 h-8 md:w-10 md:h-10" />
      </div>
      <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2 leading-snug">{name}</h3>
      <p className="text-gray-600 mb-4 flex-grow text-base md:text-lg">{description}</p>
      <div className="text-sm md:text-base text-gray-700 mb-1"><strong>Interest:</strong> {interest_rate}</div>
      <div className="text-sm md:text-base text-gray-700 mb-4"><strong>Tenure:</strong> {tenure}</div>
      <div className="mt-auto inline-flex items-center text-blue-600 hover:text-teal-400 font-semibold text-lg md:text-xl transition-colors duration-200 group">
        Learn More
        <ArrowRight className="ml-2 w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-1 transition-transform duration-200" />
      </div>
    </div>
  );
};

const CategoryFilter: React.FC<{ activeCategory: string; setActiveCategory: (category: string) => void }> = ({ activeCategory, setActiveCategory }) => (
  <div className="flex flex-wrap justify-center gap-3 mb-12">
    {categories.map(({ id, name, icon: Icon }) => (
      <button
        key={id}
        onClick={() => setActiveCategory(id)}
        className={`flex items-center px-4 py-2 rounded-full transition-all duration-200 ${activeCategory === id
            ? 'bg-gradient-to-r from-teal-600 to-blue-600 text-white shadow-md'
            : 'bg-white text-gray-700 hover:bg-gradient-to-r hover:from-teal-50 hover:to-blue-50 shadow-sm'
          }`}
      >
        <Icon className="w-5 h-5 mr-2" />
        {name}
      </button>
    ))}
  </div>
);

const SearchBar: React.FC<{ searchQuery: string; setSearchQuery: (query: string) => void }> = ({ searchQuery, setSearchQuery }) => (
  <div className="max-w-2xl mx-auto mb-12 relative">
    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
      <Search className="h-5 w-5 text-gray-400" />
    </div>
    <input
      type="text"
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      placeholder="Search schemes..."
      className="block w-full pl-10 pr-3 py-4 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-lg text-gray-900"
    />
  </div>
);
function transformScheme(raw: any): Scheme {
  return {
    id: raw.id,
    icon: raw.icon || 'PiggyBank',
    name: raw.name,
    description: raw.description,
    interest_rate: raw.interest_rate,
    tenure: raw.tenure,
    category: raw.category,
    link: raw.link,
  };
}
export default function Page() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const { data, isLoading, isError } = useQuery({
    queryKey: ['schemes'],
    queryFn: fetchSchemes,
  });
  const schemes: Scheme[] = (data || []).map(transformScheme);

  const filteredSchemes = schemes.filter(scheme => {
    const matchesCategory = activeCategory === 'all' || scheme.category === activeCategory;
    const matchesSearch = scheme.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scheme.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 font-sans antialiased">
      <Header />
      <main className="max-w-7xl mx-auto py-12 px-4 md:py-16 md:px-8 lg:py-20 lg:px-16">
        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <CategoryFilter activeCategory={activeCategory} setActiveCategory={setActiveCategory} />

        {/* {filteredSchemes.length > 0 ? (
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 xl:gap-10">
            {filteredSchemes.map((scheme) => (
              <SchemeCard key={scheme.id} {...scheme} />
            ))}
          </section>
        ) : (
          <div className="text-center py-16">
            <div className="mx-auto w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mb-6">
              <Search className="w-12 h-12 text-teal-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No schemes found</h3>
            <p className="text-gray-600 max-w-md mx-auto">
              Try adjusting your search or filter criteria to find what you're looking for.
            </p>
          </div>
        )} */}
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <LoadingSpinner label="Loading schemes..." />
          </div>
        ) : isError ? (
          <div className="text-center py-16 text-red-600">
            <h3 className="text-2xl font-bold mb-2">Failed to load schemes</h3>
            <p className="text-gray-600 max-w-md mx-auto">Please try again later.</p>
          </div>
        ) : filteredSchemes.length > 0 ? (
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 xl:gap-10">
            {filteredSchemes.map((scheme) => (
              <SchemeCard key={scheme.id} {...scheme} />
            ))}
          </section>
        ) : (
          <div className="text-center py-16">
            <div className="mx-auto w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mb-6">
              <Search className="w-12 h-12 text-teal-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No schemes found</h3>
            <p className="text-gray-600 max-w-md mx-auto">
              Try adjusting your search or filter criteria to find what you're looking for.
            </p>
          </div>
        )}

      </main>
    </div>
  );
}
