"use client";

import {
  Zap,
  Timer,
  CookingPot,
  ChefHat,
  Clock3,
  Circle,
  CircleDot,
  CircleGauge,
  Sparkles,
} from "lucide-react";

const cookingTimes = [
  {
    value: "under-15",
    label: "Quick",
    description: "Under 15 min",
    icon: Zap,
  },
  {
    value: "15-30",
    label: "15–30 min",
    description: "Quick everyday meals",
    icon: Timer,
  },
  {
    value: "30-45",
    label: "30–45 min",
    description: "More time to prepare",
    icon: CookingPot,
  },
  {
    value: "45-60",
    label: "45–60 min",
    description: "Enjoy the process",
    icon: Clock3,
  },
  {
    value: "no-rush",
    label: "No Rush",
    description: "Time isn't a concern",
    icon: ChefHat,
  },
];

const difficultyOptions = [
  {
    value: "very-easy",
    label: "Keep It Simple",
    description: "Minimal steps",
    icon: Circle,
  },
  {
    value: "easy",
    label: "Easy",
    description: "Simple recipes",
    icon: CircleDot,
  },
  {
    value: "moderate",
    label: "Moderate",
    description: "More preparation",
    icon: CircleGauge,
  },
  {
    value: "advanced",
    label: "I Enjoy Cooking",
    description: "More involved recipes",
    icon: Sparkles,
  },
];

export default function CookingStep({
  cookingTime,
  cookingDifficulty,
  onChange,
}) {
  return (
    <div className="mx-auto max-w-5xl">

      {/* HEADER */}
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold">
          How do you want to cook?
        </h2>

        <p className="mt-1 text-muted-foreground">
          Choose the time and cooking experience that suits you.
        </p>
      </div>

      {/* COOKING TIME */}
      <div className="mb-6">
        <div className="mb-3">
          <h3 className="font-semibold">
            How much time do you have?
          </h3>

          <p className="mt-0.5 text-sm text-muted-foreground">
            We'll recommend recipes that fit your schedule.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {cookingTimes.map((time) => {
            const selected = cookingTime === time.value;
            const Icon = time.icon;

            return (
              <button
                key={time.value}
                type="button"
                onClick={() =>
                  onChange({
                    cookingTime: time.value,
                  })
                }
                className={`group flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-200 ${
                  selected
                    ? "border-orange-600 bg-orange-50 ring-2 ring-orange-600"
                    : "hover:border-orange-300 hover:bg-orange-50/40"
                }`}
              >
                {/* ORANGE ICON */}
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-500">
                  <Icon size={18} />
                </div>

                {/* CONTENT */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-semibold">
                      {time.label}
                    </h4>

                    {selected && (
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-500 text-xs font-bold text-white">
                        ✓
                      </span>
                    )}
                  </div>

                  <p className="truncate text-xs text-muted-foreground">
                    {time.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* DIVIDER */}
      <div className="my-6 border-t" />

      {/* COOKING EXPERIENCE */}
      <div>
        <div className="mb-3">
          <h3 className="font-semibold">
            What cooking experience do you prefer?
          </h3>

          <p className="mt-0.5 text-sm text-muted-foreground">
            Choose the level of effort you're comfortable with.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {difficultyOptions.map((option) => {
            const selected =
              cookingDifficulty === option.value;

            const Icon = option.icon;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() =>
                  onChange({
                    cookingDifficulty: option.value,
                  })
                }
                className={`group flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-200 ${
                  selected
                    ? "border-orange-600 bg-orange-50 ring-2 ring-orange-600"
                    : "hover:border-orange-300 hover:bg-orange-50/40"
                }`}
              >
                {/* ORANGE ICON */}
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
                  <Icon size={18} />
                </div>

                {/* CONTENT */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-semibold">
                      {option.label}
                    </h4>

                    {selected && (
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-500 text-xs font-bold text-white">
                        ✓
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-muted-foreground">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
}