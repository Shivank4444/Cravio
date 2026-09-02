"use client";

import {
  Refrigerator,
  ShoppingBasket,
  Check,
  Lightbulb,
} from "lucide-react";

export default function PantryStep({
  usePantry,
  prioritizePantry,
  prioritizeExpiring,
  onChange,
}) {
  const handleUsePantry = (checked) => {
    onChange({
      usePantry: checked,

      // Reset pantry preferences when disabled
      prioritizePantry: checked
        ? prioritizePantry
        : false,

      prioritizeExpiring: checked
        ? prioritizeExpiring
        : false,
    });
  };

  const options = [
    {
      value: true,
      title: "Yes, use my pantry",
      description: "Use ingredients I already have.",
      icon: Refrigerator,
    },
    {
      value: false,
      title: "Start fresh",
      description: "Generate without using my pantry.",
      icon: ShoppingBasket,
    },
  ];

  return (
    <div>
      {/* HEADER */}
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold">
          Should Cravio use your pantry?
        </h2>

        <p className="mt-2 text-muted-foreground">
          We'll use ingredients you already have to save money and reduce waste.
        </p>
      </div>

      {/* PANTRY OPTIONS */}
      <div className="mx-auto mt-14 grid w-full max-w-5xl gap-4 sm:grid-cols-2">
        {options.map((option) => {
          const selected = usePantry === option.value;
          const Icon = option.icon;

          return (
            <button
              key={option.title}
              type="button"
              onClick={() => handleUsePantry(option.value)}
              className={`group relative min-h-[180px] rounded-2xl border p-7 text-left transition-all duration-200 ${
                selected
                  ? "border-orange-500 bg-orange-50 ring-2 ring-orange-500"
                  : "hover:border-orange-300 hover:bg-orange-50/40"
              }`}
            >
              {/* ICON */}
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl text-orange-500">
                <Icon size={25} />
              </div>

              {/* CONTENT */}
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold">
                  {option.title}
                </h3>

                {selected && (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-500 text-white">
                    <Check size={15} strokeWidth={3} />
                  </div>
                )}
              </div>

              <p className="mt-2 text-base text-muted-foreground">
                {option.description}
              </p>
            </button>
          );
        })}
      </div>

      {/* INFO BOX */}
      <div className="mx-auto mt-6 flex w-full max-w-5xl items-start gap-3 rounded-xl bg-muted p-5">
        <div className="mt-0.5 shrink-0 text-orange-500">
          <Lightbulb size={19} />
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">
          Later, Cravio will automatically retrieve your pantry items and use
          them while generating your personalized meal plan.
        </p>
      </div>
    </div>
  );
}