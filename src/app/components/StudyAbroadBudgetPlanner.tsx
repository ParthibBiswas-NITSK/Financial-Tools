"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  Calculator,
  DollarSign,
  Globe,
  TrendingUp,
  AlertTriangle,
  Download,
  Upload,
  Plus,
  Minus,
} from "lucide-react";

export default function StudyAbroadBudgetPlanner() {
  const [months, setMonths] = useState(12);
  const [monthly, setMonthly] = useState({
    rent: 0,
    groceries: 0,
    dining: 0,
    diningMultiplier: 1,
    entertainment: 0,
    transport: 0,
    calls: 0,
  });
  const [additional, setAdditional] = useState({
    caution: 0,
    travel: 0,
    programFee: 0,
    insurance: 0,
    fees: 0,
    preparation: 0,
    prerequisites: 0,
    currency: 0,
    shopping: 0,
    travel2: 0,
    other: 0,
  });
  const [budget, setBudget] = useState({
    available: 0,
    scholarships: 0,
    family: 0,
    income: 0,
    loan: 0,
    other: 0,
  });
  const [safetyNet, setSafetyNet] = useState(10);
  const [currency, setCurrency] = useState({ code: "INR", symbol: "₹", rate: 1 });
  const [customItems, setCustomItems] = useState([]);
  const [newCustomItem, setNewCustomItem] = useState({
    name: "",
    amount: 0,
    category: "additional",
  });
  const [savedPlans, setSavedPlans] = useState([]);
  const [activePlan, setActivePlan] = useState(null);

  // Refs for keyboard navigation
  const customNameRef = useRef(null);
  const customAmountRef = useRef(null);

  useEffect(() => {
    const savedData = localStorage.getItem("studyAbroadBudgetPlanner");
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      setMonths(parsedData.months || 12);
      setMonthly(parsedData.monthly || monthly);
      setAdditional(parsedData.additional || additional);
      setBudget(parsedData.budget || budget);
      setSafetyNet(parsedData.safetyNet || 10);
      setCurrency(parsedData.currency || { code: "INR", symbol: "₹", rate: 1 });
      setCustomItems(parsedData.customItems || []);
    }
  }, []);
  useEffect(() => {
    console.log("localStorage type:", typeof localStorage);
    console.log("localStorage value:", localStorage);
  }, []);

  useEffect(() => {
    const dataToSave = {
      months,
      monthly,
      additional,
      budget,
      safetyNet,
      currency,
      customItems,
    };
    localStorage.setItem("studyAbroadBudgetPlanner", JSON.stringify(dataToSave));
  }, [months, monthly, additional, budget, safetyNet, currency, customItems]);

  useEffect(() => {
    const savedPlansData = localStorage.getItem("savedBudgetPlans");
    if (savedPlansData) {
      setSavedPlans(JSON.parse(savedPlansData));
    }
  }, []);

  const monthlyTotal =
    monthly.rent +
    monthly.groceries +
    monthly.dining * monthly.diningMultiplier +
    monthly.entertainment +
    monthly.transport +
    monthly.calls;

  const customItemsTotal = customItems.reduce(
    (total, item) => total + (item.amount || 0),
    0
  );

  const additionalTotal =
    additional.caution +
    additional.travel +
    additional.programFee +
    additional.insurance +
    additional.fees +
    additional.preparation +
    additional.prerequisites +
    additional.currency +
    additional.shopping +
    additional.travel2 +
    additional.other +
    customItemsTotal;

  const availableTotal =
    budget.available +
    budget.scholarships +
    budget.family +
    budget.income +
    budget.loan +
    budget.other;

  const expectedCost = (monthlyTotal * months + additionalTotal) * (1 + safetyNet / 100);
  const balanceSheet = availableTotal - expectedCost;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: currency.code,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount * currency.rate);
  };

  const InputField = ({
    label,
    value,
    onChange,
    icon: Icon,
    placeholder = "0",
    step = 1,
    min,
    max,
    showSlider = false,
    unit = "",
    id,
    autoFocus = false,
    onKeyDown,
  }) => (
    <div className="mb-5">
      <label htmlFor={id} className="block text-sm font-semibold text-gray-900 mb-1 flex items-center gap-2">
        {Icon && <Icon className="w-5 h-5 text-gray-700" />}
        {label}
      </label>
      <div className="flex items-center gap-3">
        <div className="relative flex-grow">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-700 pointer-events-none">
            {currency.symbol}
          </span>
          <input
            id={id}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            value={value === 0 ? "" : value}
            onChange={e => {
              // Allow any number of digits, but only numbers
              const val = e.target.value.replace(/[^0-9]/g, "");
              // Don't convert to Number until you need to use it
              onChange({ target: { value: val } });
            }}
            placeholder={placeholder}
            className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
            autoFocus={autoFocus}
            onKeyDown={onKeyDown}
          />
        </div>
        {showSlider && (
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value || 0}
            onChange={onChange}
            className="w-40 h-2 rounded-lg accent-blue-600 cursor-pointer"
          />
        )}
        {unit && <span className="text-gray-700 font-semibold">{unit}</span>}
      </div>
    </div>
  );

  const SectionCard = ({ title, children, totalLabel, totalValue, icon: Icon }) => (
    <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-center mb-5 gap-3">
        {Icon && <Icon className="w-6 h-6 text-blue-600" />}
        <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
      </div>
      <div>{children}</div>
      <div className="mt-6 pt-4 border-t border-gray-200 flex justify-between items-center">
        <span className="font-semibold text-gray-900">{totalLabel}</span>
        <span className="text-xl font-bold text-gray-900">{formatCurrency(totalValue)}</span>
      </div>
    </div>
  );

  const handleAddCustomItem = () => {
    if (newCustomItem.name.trim() && newCustomItem.amount > 0) {
      setCustomItems([
        ...customItems,
        { ...newCustomItem, id: Date.now() },
      ]);
      setNewCustomItem({ name: "", amount: 0, category: "additional" });
      customNameRef.current?.focus();
    }
  };

  const handleRemoveCustomItem = (id) => {
    setCustomItems(customItems.filter((item) => item.id !== id));
  };

  const handleSavePlan = () => {
    const planName = prompt("Enter a name for this budget plan:");
    if (planName) {
      const newPlan = {
        id: Date.now(),
        name: planName,
        months,
        monthly: { ...monthly },
        additional: { ...additional },
        budget: { ...budget },
        safetyNet,
        currency: { ...currency },
        customItems: [...customItems],
        createdAt: new Date().toISOString(),
      };

      const updatedPlans = [...savedPlans, newPlan];
      setSavedPlans(updatedPlans);
      localStorage.setItem("savedBudgetPlans", JSON.stringify(updatedPlans));
    }
  };

  const handleLoadPlan = (plan) => {
    setActivePlan(plan.id);
    setMonths(plan.months);
    setMonthly(plan.monthly);
    setAdditional(plan.additional);
    setBudget(plan.budget);
    setSafetyNet(plan.safetyNet);
    setCurrency(plan.currency);
    setCustomItems(plan.customItems || []);
  };

  const handleDeletePlan = (id, e) => {
    e.stopPropagation();
    const updatedPlans = savedPlans.filter((plan) => plan.id !== id);
    setSavedPlans(updatedPlans);
    localStorage.setItem("savedBudgetPlans", JSON.stringify(updatedPlans));

    if (activePlan === id) {
      setActivePlan(null);
    }
  };

  const handleExportData = () => {
    const data = {
      months,
      monthly,
      additional,
      budget,
      safetyNet,
      currency,
      customItems,
      summary: {
        monthlyTotal,
        additionalTotal,
        availableTotal,
        expectedCost,
        balanceSheet,
      },
    };

    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(dataBlob);
    link.download = `study-abroad-budget-${new Date()
      .toISOString()
      .split("T")[0]}.json`;
    link.click();
  };

  const handleImportData = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const importedData = JSON.parse(event.target.result);

          if (
            importedData.monthly &&
            importedData.additional &&
            importedData.budget
          ) {
            setMonths(importedData.months || 12);
            setMonthly(importedData.monthly);
            setAdditional(importedData.additional);
            setBudget(importedData.budget);
            setSafetyNet(importedData.safetyNet || 10);
            setCurrency(
              importedData.currency || { code: "INR", symbol: "₹", rate: 1 }
            );
            setCustomItems(importedData.customItems || []);

            alert("Budget data imported successfully!");
          } else {
            alert("Invalid file format. Please select a valid budget file.");
          }
        } catch (error) {
          alert("Error parsing the file. Please make sure it's a valid JSON file.");
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-teal-700 via-blue-700 to-teal-600 text-white pt-28 pb-16 px-6 md:px-12 lg:px-20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full"></div>
          <div className="absolute bottom-10 right-20 w-40 h-40 bg-white rounded-full"></div>
          <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-white rounded-full"></div>
        </div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight">
            Study Abroad Budget Planner
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto">
            Plan your international education expenses and manage your budget
            effectively.
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Controls Bar */}
        <div className="mb-8 flex flex-wrap gap-4 justify-between items-center">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="bg-white rounded-2xl shadow-md p-4 border border-gray-200 flex items-center gap-3">
              <Globe className="w-5 h-5 text-blue-600" />
              <span className="text-md font-semibold text-gray-900">Currency:</span>
              <select
                value={currency.code}
                onChange={(e) => {
                  const val = e.target.value;
                  const symbol = val === "USD" ? "$" : val === "EUR" ? "€" : "₹";
                  const rate = val === "USD" ? 0.012 : val === "EUR" ? 0.011 : 1;
                  setCurrency({ code: val, symbol, rate });
                }}
                className="px-2 py-1 border border-gray-300 rounded-md font-semibold text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                aria-label="Select currency"
              >
                <option value="INR">Indian Rupee (₹)</option>
                <option value="USD">US Dollar ($)</option>
                <option value="EUR">Euro (€)</option>
              </select>
            </div>

            <div className="bg-white rounded-2xl shadow-md p-4 border border-gray-200 flex items-center gap-3">
              <span className="text-md font-semibold text-gray-900">Duration (months):</span>
              <input
                type="number"
                value={months}
                onChange={(e) => setMonths(Math.min(Math.max(Number(e.target.value), 1), 60))}
                min="1"
                max="60"
                className="w-20 px-3 py-1 border border-gray-300 rounded-md font-semibold text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                aria-label="Duration in months"
              />
              <input
                type="range"
                min="1"
                max="60"
                step="1"
                value={months}
                onChange={(e) => setMonths(Number(e.target.value))}
                className="w-40 h-2 rounded-lg accent-blue-600 cursor-pointer"
                aria-label="Duration slider"
              />
            </div>
          </div>
        </div>

        {/* Saved Plans */}
        {savedPlans.length > 0 && (
          <section className="mb-8">
            <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-200">
              <h3 className="font-semibold text-lg text-gray-900 mb-4">Saved Budget Plans</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {savedPlans.map((plan) => (
                  <div
                    key={plan.id}
                    className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                      activePlan === plan.id
                        ? "bg-blue-50 border-blue-500"
                        : "bg-gray-50 border-gray-200 hover:bg-gray-100"
                    }`}
                    onClick={() => handleLoadPlan(plan)}
                    title={`Load plan: ${plan.name}`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium text-gray-900">{plan.name}</h4>
                        <p className="text-sm text-gray-500">
                          {new Date(plan.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <button
                        onClick={(e) => handleDeletePlan(plan.id, e)}
                        className="text-red-500 hover:text-red-700 text-xl font-bold leading-none"
                        title="Delete plan"
                        aria-label={`Delete plan ${plan.name}`}
                      >
                        &times;
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Main Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Monthly Expenses */}
          <SectionCard
            title="Monthly Living Expenses"
            icon={DollarSign}
            totalLabel="Monthly Total"
            totalValue={monthlyTotal}
          >
            <InputField
              label="Rent + Utilities"
              value={monthly.rent}
              onChange={(e) =>
                setMonthly({ ...monthly, rent: Number(e.target.value) })
              }
              min={0}
              step={100}
              icon={DollarSign}
              id="rent"
            />
            <InputField
              label="Groceries & Food"
              value={monthly.groceries}
              onChange={(e) =>
                setMonthly({ ...monthly, groceries: Number(e.target.value) })
              }
              min={0}
              step={100}
              icon={DollarSign}
              id="groceries"
            />
            <div className="grid grid-cols-2 gap-4">
              <InputField
                label="Dining Out"
                value={monthly.dining}
                onChange={(e) =>
                  setMonthly({ ...monthly, dining: Number(e.target.value) })
                }
                min={0}
                step={50}
                icon={DollarSign}
                id="dining"
              />
              <div className="mb-5">
                <label htmlFor="diningMultiplier" className="block text-sm font-semibold text-gray-900 mb-1">
                  Dining Frequency
                </label>
                <select
                  id="diningMultiplier"
                  value={monthly.diningMultiplier}
                  onChange={(e) =>
                    setMonthly({
                      ...monthly,
                      diningMultiplier: Number(e.target.value),
                    })
                  }
                  className="w-full border border-gray-300 rounded-md p-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value={0.5}>Rarely</option>
                  <option value={1}>Normal</option>
                  <option value={1.5}>Often</option>
                  <option value={2}>Very Often</option>
                </select>
              </div>
            </div>
            <InputField
              label="Entertainment & Social"
              value={monthly.entertainment}
              onChange={(e) =>
                setMonthly({ ...monthly, entertainment: Number(e.target.value) })
              }
              min={0}
              step={50}
              icon={DollarSign}
              id="entertainment"
            />
            <InputField
              label="Transportation"
              value={monthly.transport}
              onChange={(e) =>
                setMonthly({ ...monthly, transport: Number(e.target.value) })
              }
              min={0}
              step={50}
              icon={DollarSign}
              id="transport"
            />
            <InputField
              label="Communication & Internet"
              value={monthly.calls}
              onChange={(e) =>
                setMonthly({ ...monthly, calls: Number(e.target.value) })
              }
              min={0}
              step={50}
              icon={DollarSign}
              id="calls"
            />
          </SectionCard>

          {/* One-time Expenses */}
          <SectionCard
            title="One-time & Setup Costs"
            icon={Globe}
            totalLabel="Total One-time Costs"
            totalValue={additionalTotal}
          >
            {/* Input fields for one-time expenses */}
            { [
              { label: "Security Deposit", key: "caution" },
              { label: "Flight Tickets", key: "travel" },
              { label: "Program/University Fees", key: "programFee" },
              { label: "Health & Travel Insurance", key: "insurance" },
              { label: "Visa & Processing Fees", key: "fees" },
              { label: "Test Prep & Applications", key: "preparation" },
              { label: "Course Prerequisites", key: "prerequisites" },
              { label: "Initial Cash/Currency", key: "currency" },
              { label: "Shopping & Personal Items", key: "shopping" },
              { label: "Local Travel & Exploration", key: "travel2" },
              { label: "Miscellaneous", key: "other" },
            ].map(({ label, key }) => (
              <InputField
                key={key}
                label={label}
                value={additional[key]}
                onChange={(e) =>
                  setAdditional({ ...additional, [key]: Number(e.target.value) })
                }
                min={0}
                step={100}
                icon={DollarSign}
                id={key}
              />
            ))}
          </SectionCard>

          {/* Available Funding */}
          <SectionCard
            title="Available Funding Sources"
            icon={TrendingUp}
            totalLabel="Total Available Funds"
            totalValue={availableTotal}
          >
            <InputField
              label="Current Savings"
              value={budget.available}
              onChange={(e) =>
                setBudget({ ...budget, available: Number(e.target.value) })
              }
              min={0}
              step={100}
              icon={DollarSign}
              id="available"
            />
            <InputField
              label="Scholarships & Grants"
              value={budget.scholarships}
              onChange={(e) =>
                setBudget({ ...budget, scholarships: Number(e.target.value) })
              }
              min={0}
              step={100}
              icon={DollarSign}
              id="scholarships"
            />
            <InputField
              label="Family Contribution"
              value={budget.family}
              onChange={(e) =>
                setBudget({ ...budget, family: Number(e.target.value) })
              }
              min={0}
              step={100}
              icon={DollarSign}
              id="family"
            />
            <InputField
              label="Part-time Work Income"
              value={budget.income}
              onChange={(e) =>
                setBudget({ ...budget, income: Number(e.target.value) })
              }
              min={0}
              step={100}
              icon={DollarSign}
              id="income"
            />
            <InputField
              label="Education Loan"
              value={budget.loan}
              onChange={(e) =>
                setBudget({ ...budget, loan: Number(e.target.value) })
              }
              min={0}
              step={100}
              icon={DollarSign}
              id="loan"
            />
            <InputField
              label="Other Sources"
              value={budget.other}
              onChange={(e) =>
                setBudget({ ...budget, other: Number(e.target.value) })
              }
              min={0}
              step={100}
              icon={DollarSign}
              id="other"
            />
          </SectionCard>
        </div>

        {/* Summary Section */}
        <section className="mt-12 space-y-8">
          {/* Emergency Buffer Slider */}
          <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-200 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-yellow-600" />
              <div>
                <h4 className="text-lg font-semibold text-gray-900">
                  Emergency Buffer
                </h4>
                <p className="text-sm text-gray-600">
                  Recommended: 10-20%
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="0"
                max="30"
                step="5"
                value={safetyNet}
                onChange={(e) => setSafetyNet(Number(e.target.value))}
                className="w-48 h-2 rounded-lg accent-yellow-500 cursor-pointer"
                aria-label="Emergency buffer percentage"
              />
              <div className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded font-bold w-16 text-center">
                {safetyNet}%
              </div>
            </div>
          </div>

          {/* Results Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Cost Breakdown */}
            <div className="bg-white rounded-2xl p-8 border-2 border-gray-300 shadow-lg">
              <div className="flex items-center mb-5 gap-3">
                <Calculator className="w-8 h-8 text-blue-600" />
                <h3 className="text-xl font-bold text-gray-900">Cost Breakdown</h3>
              </div>
              <div className="space-y-3 text-gray-900">
                <div className="flex justify-between">
                  <span>Monthly × {months} months</span>
                  <span className="font-semibold">{formatCurrency(monthlyTotal * months)}</span>
                </div>
                <div className="flex justify-between">
                  <span>One-time expenses</span>
                  <span className="font-semibold">{formatCurrency(additionalTotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Emergency buffer ({safetyNet}%)</span>
                  <span className="font-semibold">
                    {formatCurrency(expectedCost - (monthlyTotal * months + additionalTotal))}
                  </span>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-gray-300 flex justify-between items-center">
                <span className="text-lg font-bold text-gray-900">Total Required</span>
                <span className="text-3xl font-extrabold text-gray-900">{formatCurrency(expectedCost)}</span>
              </div>
            </div>

            {/* Available Funds */}
            <div className="bg-white rounded-2xl p-8 border-2 border-gray-300 shadow-lg">
              <div className="flex items-center mb-5 gap-3">
                <TrendingUp className="w-8 h-8 text-green-600" />
                <h3 className="text-xl font-bold text-gray-900">Available Funds</h3>
              </div>
              <div className="space-y-3 text-gray-900">
                <div className="flex justify-between">
                  <span>Personal savings</span>
                  <span className="font-semibold">{formatCurrency(budget.available)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Financial aid</span>
                  <span className="font-semibold">{formatCurrency(budget.scholarships)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Family support</span>
                  <span className="font-semibold">{formatCurrency(budget.family)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Income & loans</span>
                  <span className="font-semibold">{formatCurrency(budget.income + budget.loan + budget.other)}</span>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-gray-300 flex justify-between items-center">
                <span className="text-lg font-bold text-gray-900">Total Available</span>
                <span className="text-3xl font-extrabold text-gray-900">{formatCurrency(availableTotal)}</span>
              </div>
            </div>

            {/* Balance Sheet */}
            <div
              className={`rounded-2xl p-8 border-2 shadow-lg ${
                balanceSheet >= 0
                  ? "bg-green-50 border-green-400"
                  : "bg-red-50 border-red-400"
              }`}
            >
              <div className="flex items-center mb-5 gap-3">
                <DollarSign className="w-8 h-8 text-gray-900" />
                <h3 className="text-xl font-bold text-gray-900">Financial Status</h3>
              </div>

              <div className="text-center">
                <div className="text-sm text-gray-900 mb-2">
                  {balanceSheet >= 0 ? "Surplus" : "Shortfall"}
                </div>
                <div className="text-4xl font-extrabold mb-4 text-gray-900">
                  {formatCurrency(Math.abs(balanceSheet))}
                </div>
                <div
                  className={`inline-flex items-center px-5 py-2 rounded-full text-sm font-medium ${
                    balanceSheet >= 0
                      ? "bg-green-100 text-green-800 border border-green-400"
                      : "bg-red-100 text-red-800 border border-red-400"
                  }`}
                >
                  {balanceSheet >= 0 ? "✓ Well Funded" : "⚠ Need More Funds"}
                </div>
              </div>

              {balanceSheet < 0 && (
                <div className="mt-6 p-4 bg-gray-100 rounded-md text-gray-700 text-sm">
                  Consider: Apply for more scholarships, increase family support,
                  or look for part-time work opportunities.
                </div>
              )}
            </div>
          </div>

          {/* Quick Insights */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 border-l-4 border-blue-600 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2">Monthly Budget</h4>
              <p className="text-3xl font-bold text-gray-900">{formatCurrency(monthlyTotal)}</p>
              <p className="text-sm text-gray-600">Per month living costs</p>
            </div>

            <div className="bg-white rounded-xl p-6 border-l-4 border-purple-600 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2">Setup Costs</h4>
              <p className="text-3xl font-bold text-gray-900">{formatCurrency(additionalTotal)}</p>
              <p className="text-sm text-gray-600">One-time expenses</p>
            </div>

            <div className="bg-white rounded-xl p-6 border-l-4 border-indigo-600 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2">Coverage Ratio</h4>
              <p className="text-3xl font-bold text-gray-900">
                {expectedCost > 0
                  ? ((availableTotal / expectedCost) * 100).toFixed(1)
                  : 0}
                %
              </p>
              <p className="text-sm text-gray-600">Of total costs covered</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}