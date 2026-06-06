"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Calculator as CalculatorIcon,
  FileText,
  CreditCard,
} from "lucide-react";
import { useState, useEffect } from "react";

// Define types for better type safety
type NavLink = {
  href: string;
  label: string;
  icon: React.ReactNode;
};

type DropdownOption = {
  href: string;
  label: string;
};

type MobileLink = NavLink & {
  children?: DropdownOption[];
};

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isCardDropdownOpen, setCardDropdownOpen] = useState(false);
  const [isDropdownVisible, setDropdownVisible] = useState(false);
  const [dropdownCloseTimeout, setDropdownCloseTimeout] = useState<NodeJS.Timeout | null>(null);

  const toggleMobileMenu = () => setMobileMenuOpen(prev => !prev);

  const handleDropdownMouseEnter = () => {
    if (dropdownCloseTimeout) {
      clearTimeout(dropdownCloseTimeout);
      setDropdownCloseTimeout(null);
    }
    setCardDropdownOpen(true);
    setDropdownVisible(true);
  };

  const handleDropdownMouseLeave = () => {
    const timeout = setTimeout(() => {
      setDropdownVisible(false);
      setTimeout(() => setCardDropdownOpen(false), 200);
    }, 200);
    setDropdownCloseTimeout(timeout);
  };

  const handleMenuMouseEnter = () => {
    if (dropdownCloseTimeout) {
      clearTimeout(dropdownCloseTimeout);
      setDropdownCloseTimeout(null);
    }
    setDropdownVisible(true);
  };

  const handleMenuMouseLeave = () => {
    setDropdownVisible(false);
    setTimeout(() => {
      if (!isDropdownVisible) {
        setCardDropdownOpen(false);
      }
    }, 200);
  };

  // Navigation data
  const NAV_LINKS: NavLink[] = [
    {
      href: "/",
      label: "Calculators",
      icon: <CalculatorIcon className="h-4 w-4 mr-1" />,
    },
    {
      href: "/invest-comparison",
      label: "Compare Investments",
      icon: <CreditCard className="h-4 w-4 mr-1" />,
    },
    {
      href: "/calculators/privacy-policy",
      label: "Privacy Policy",
      icon: <FileText className="h-4 w-4 mr-1" />,
    },
  ];

  const CREDIT_CARD_DROPDOWN_OPTIONS: DropdownOption[] = [
    {
      href: "/calculators/credit-card-comparison",
      label: "Credit Card Comparison",
    },
    {
      href: "/calculators/find-my-card",
      label: "Find My Card",
    },
  ];

  const MOBILE_LINKS: MobileLink[] = [
    {
      label: "Calculators",
      href: "/",
      icon: <CalculatorIcon className="h-4 w-4 mr-1" />,
    },
    {
      label: "Compare Credit Cards",
      icon: <CreditCard className="h-4 w-4 mr-1" />,
      children: CREDIT_CARD_DROPDOWN_OPTIONS,
    },
    {
      label: "Compare Investments",
      href: "/invest-comparison",
      icon: <CreditCard className="h-4 w-4 mr-1" />,
    },
    {
      label: "Privacy Policy",
      href: "/calculators/privacy-policy",
      icon: <FileText className="h-4 w-4 mr-1" />,
    },
  ];

  // Helper function to check if a link is active
  const isActive = (href: string) => pathname === href;
  const isCardSectionActive = pathname.startsWith("/calculators/credit-card");

  return (
    <header className="bg-white sticky top-0 z-50 text-black shadow-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center hover:opacity-90">
            <CalculatorIcon className="h-8 w-8 text-blue-600 mr-2" />
            <span className="text-xl font-bold text-black">
              Financial<span className="text-blue-600">Tools</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <ul className="flex space-x-8">
              {/* Calculators Link */}
              <li>
                <Link
                  href="/"
                  className={`flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                    isActive("/")
                      ? "border-blue-600 text-black font-semibold"
                      : "border-transparent text-gray-600 hover:text-black hover:border-blue-400"
                  }`}
                >
                  <CalculatorIcon className="h-4 w-4 mr-1" />
                  Calculators
                </Link>
              </li>

              {/* Credit Cards Dropdown */}
              <li
                className="relative"
                onMouseEnter={handleDropdownMouseEnter}
                onMouseLeave={handleDropdownMouseLeave}
              >
                <button
                  className={`flex items-center px-1 pt-1 border-b-2 text-sm font-medium focus:outline-none ${
                    isCardSectionActive
                      ? "border-blue-600 text-black font-semibold"
                      : "border-transparent text-gray-600 hover:text-black hover:border-blue-400"
                  }`}
                  aria-haspopup="true"
                  aria-expanded={isCardDropdownOpen}
                >
                  <CreditCard className="h-4 w-4 mr-1" />
                  Compare Credit Cards
                  <svg
                    className="ml-1 h-3 w-3"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.08 1.04l-4.25 4.25a.75.75 0 01-1.06 0L5.21 8.27a.75.75 0 01.02-1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
                
                {isCardDropdownOpen && (
                  <div 
                    className={`absolute left-0 mt-2 w-56 rounded-md shadow-lg bg-white border border-gray-100 z-20 transition-opacity duration-200 ${
                      isDropdownVisible ? "opacity-100" : "opacity-0"
                    }`}
                    onMouseEnter={handleMenuMouseEnter}
                    onMouseLeave={handleMenuMouseLeave}
                  >
                    <div className="py-2">
                      {CREDIT_CARD_DROPDOWN_OPTIONS.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={`block px-4 py-2 text-sm ${
                            isActive(item.href)
                              ? "bg-blue-50 text-blue-600"
                              : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                          }`}
                          onClick={() => {
                            setCardDropdownOpen(false);
                            setDropdownVisible(false);
                          }}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </li>

              {/* Other Navigation Links */}
              {NAV_LINKS.slice(1).map(({ href, label, icon }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className={`flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                      isActive(href)
                        ? "border-blue-600 text-black font-semibold"
                        : "border-transparent text-gray-600 hover:text-black hover:border-blue-400"
                    }`}
                  >
                    {icon}
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              type="button"
              onClick={toggleMobileMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-black hover:bg-gray-100 focus:outline-none"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen ? (
                <svg
                  className="h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white">
            {MOBILE_LINKS.map((item) => (
              <div key={item.label}>
                {item.href ? (
                  <Link
                    href={item.href}
                    className={`flex items-center px-3 py-2 rounded-md text-base font-medium ${
                      isActive(item.href)
                        ? "bg-blue-50 text-blue-600"
                        : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
                    }`}
                    onClick={toggleMobileMenu}
                  >
                    {item.icon}
                    {item.label}
                  </Link>
                ) : (
                  <>
                    <div className="flex items-center px-3 py-2 text-base font-medium text-gray-800">
                      {item.icon}
                      {item.label}
                    </div>
                    {item.children && (
                      <div className="pl-8 space-y-1">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className={`block px-3 py-2 rounded-md text-sm ${
                              isActive(child.href)
                                ? "bg-blue-50 text-blue-600"
                                : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
                            }`}
                            onClick={toggleMobileMenu}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}