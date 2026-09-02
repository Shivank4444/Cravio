"use client";

import {
  Utensils,
  CalendarDays,
  CalendarRange,
} from "lucide-react";

const budgetTypes = [
  {
    value: "meal",
    label: "Per Meal",
    description: "Budget for each meal",
    icon: Utensils,
  },
  {
    value: "day",
    label: "Per Day",
    description: "Total budget for one day",
    icon: CalendarDays,
  },
  {
    value: "week",
    label: "Per Week",
    description: "Plan your weekly spending",
    icon: CalendarRange,
  },
];

export default function BudgetStep({ budget, onChange }) {
  const updateAmount = (amount) => {
    onChange({
      ...budget,
      amount,
    });
  };

  const updateType = (type) => {
    onChange({
      ...budget,
      type,
    });
  };

  return (
    <div>
      {/* HEADER */}
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-bold">
          What's your budget?
        </h2>

        <p className="mt-2 text-muted-foreground">
          Set a spending limit for your meal plan.
        </p>
      </div>

      {/* BUDGET AMOUNT */}
      <div className="mx-auto mb-10 max-w-lg">
        <label className="mb-2 block text-sm font-semibold">
          Your budget
        </label>

        <div className="flex items-center rounded-2xl border bg-background px-5 shadow-sm transition focus-within:border-orange-500 focus-within:ring-4 focus-within:ring-orange-500/10">
          <span className="text-2xl font-semibold text-orange-500">
            ₹
          </span>

          <input
            type="number"
            min="0"
            value={budget.amount}
            onChange={(e) => updateAmount(e.target.value)}
            placeholder="500"
            className="w-full bg-transparent px-3 py-5 text-2xl font-semibold outline-none"
          />
        </div>

        <p className="mt-2 text-sm text-muted-foreground">
          Enter the amount you'd like to spend.
        </p>
      </div>

      {/* BUDGET TYPE */}
      <div className="mx-auto max-w-3xl">
        <div className="mb-5 text-center">
          <h3 className="font-semibold">
            How should we calculate it?
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            Choose the time period your budget applies to.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {budgetTypes.map((item) => {
            const selected = budget.type === item.value;
            const Icon = item.icon;

            return (
              <button
                key={item.value}
                type="button"
                onClick={() => updateType(item.value)}
                className={`group relative rounded-2xl border p-5 text-left transition-all duration-200 ${
                  selected
                    ? "border-orange-500 bg-orange-50 ring-2 ring-orange-500 shadow-sm"
                    : "hover:border-orange-300 hover:bg-orange-50/40 hover:shadow-sm"
                }`}
              >
                {/* ICON */}
                <div
                  className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl transition ${
                    selected
                      ? "bg-orange-500 text-white"
                      : "bg-muted text-muted-foreground group-hover:bg-orange-100 group-hover:text-orange-500"
                  }`}
                >
                  <Icon size={21} />
                </div>

                {/* TITLE + CHECK */}
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold">
                    {item.label}
                  </p>

                  {selected && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-xs font-bold text-white">
                      ✓
                    </span>
                  )}
                </div>

                {/* DESCRIPTION */}
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}