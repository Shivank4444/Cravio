import {
  HeartPulse,
  Leaf,
  Activity,
  Droplets,
  Bone,
  CircleMinus,
  ShieldPlus,
  Zap,
  Lightbulb,
} from "lucide-react";

const wellnessOptions = [
  {
    value: "heart-conscious",
    icon: HeartPulse,
    label: "Heart Conscious",
    description: "Meals focused on heart-friendly ingredients",
  },
  {
    value: "gut-friendly",
    icon: Leaf,
    label: "Gut Friendly",
    description: "Meals that support digestive wellness",
  },
  {
    value: "blood-sugar-conscious",
    icon: Activity,
    label: "Blood Sugar Conscious",
    description: "Balanced meals with mindful carbohydrate choices",
  },
  {
    value: "iron-rich",
    icon: Droplets,
    label: "Iron Rich",
    description: "Meals featuring naturally iron-rich ingredients",
  },
  {
    value: "calcium-rich",
    icon: Bone,
    label: "Calcium Rich",
    description: "Meals featuring naturally calcium-rich foods",
  },
  {
    value: "lower-sodium",
    icon: CircleMinus,
    label: "Lower Sodium",
    description: "Try to reduce high-sodium ingredients",
  },
  {
    value: "immunity-support",
    icon: ShieldPlus,
    label: "Immunity Support",
    description: "Nutrient-rich meals to support overall wellness",
  },
  {
    value: "energy-support",
    icon: Zap,
    label: "Energy Support",
    description: "Balanced meals for sustained energy",
  },
];

export default function WellnessStep({
  value = [],
  onChange,
}) {
  const toggleWellnessGoal = (goal) => {
    if (value.includes(goal)) {
      onChange(
        value.filter((item) => item !== goal)
      );
    } else {
      onChange([...value, goal]);
    }
  };

  const clearAll = () => {
    onChange([]);
  };

  return (
    <div>
      {/* HEADER */}
      <div className="mb-8 text-center">
        <h2 className="mt-3 text-2xl font-bold">
          What would you like your meals to support?
        </h2>

        <p className="mt-2 text-muted-foreground">
          Select any wellness goals that matter to you.
        </p>
      </div>

      {/* WELLNESS OPTIONS */}
      <div className="grid gap-4 sm:grid-cols-2">
        {wellnessOptions.map((option) => {
          const selected = value.includes(option.value);
          const Icon = option.icon;

          return (
            <button
              key={option.value}
              type="button"
              onClick={() =>
                toggleWellnessGoal(option.value)
              }
              className={`rounded-xl border p-4 text-left transition ${
                selected
                  ? "border-orange-500 bg-orange-50 ring-2 ring-orange-500"
                  : "hover:border-orange-300 hover:bg-muted"
              }`}
            >
              <div className="flex items-start gap-3">
                {/* ICON */}
                <Icon className="h-7 w-7 shrink-0 text-orange-500" />

                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold">
                      {option.label}
                    </h3>

                    {selected && (
                      <span className="font-bold text-orange-500">
                        ✓
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-sm text-muted-foreground">
                    {option.description}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* NONE / CLEAR SELECTION */}
      <div className="mt-6 text-center">
        <button
          type="button"
          onClick={clearAll}
          className={`rounded-lg border px-5 py-3 text-sm font-medium transition ${
            value.length === 0
              ? "border-orange-500 bg-orange-50 text-orange-600"
              : "hover:bg-muted"
          }`}
        >
          {value.length === 0
            ? "✓ No specific wellness focus"
            : "No specific wellness focus"}
        </button>
      </div>

      {/* INFO BOX */}
      <div className="mt-6 flex items-start gap-3 rounded-xl border bg-muted/40 p-4">
        <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" />

        <p className="text-sm text-muted-foreground">
          Cravio uses these preferences to personalize recipe suggestions.
          This feature provides general food recommendations and is not a
          substitute for professional medical advice.
        </p>
      </div>
    </div>
  );
}