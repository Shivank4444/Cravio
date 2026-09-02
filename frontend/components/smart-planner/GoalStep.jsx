import {
  Dumbbell,
  Flame,
  Zap,
  Scale,
  Wheat,
  Wallet,
  Soup,
  Leaf,
} from "lucide-react";

const goals = [
  {
    value: "high-protein",
    icon: Dumbbell,
    label: "High Protein",
    description: "Meals rich in protein",
  },
  {
    value: "low-calorie",
    icon: Flame,
    label: "Low Calorie",
    description: "Lighter meal options",
  },
  {
    value: "Quick & Easy",
    icon: Zap,
    label: "Quick & Easy",
    description: "Fast meals with less effort",
  },
  {
    value: "Healthy & Balanced",
    icon: Scale,
    label: "Healthy & Balanced",
    description: "A well-rounded everyday meal",
  },
  {
    value: "high-fiber",
    icon: Wheat,
    label: "High Fiber",
    description: "More fiber-rich ingredients",
  },
  {
    value: "budget-friendly",
    icon: Wallet,
    label: "Budget Friendly",
    description: "Delicious meals that cost less",
  },
  {
    value: "Healthy Comfort",
    icon: Soup,
    label: "Healthy Comfort",
    description: "Comforting meals with a healthy twist",
  },
  {
    value: "gut-friendly",
    icon: Leaf,
    label: "Gut Friendly",
    description: "Wholesome and digestion-friendly meals",
  },
];

export default function GoalStep({ value = [], onChange }) {
  const toggleGoal = (goal) => {
    if (value.includes(goal)) {
      onChange(value.filter((item) => item !== goal));
    } else {
      onChange([...value, goal]);
    }
  };

  return (
    <div>
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold">
          What matters most to you?
        </h2>

        <p className="mt-2 text-muted-foreground">
          Select as many goals as you want.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {goals.map((goal) => {
          const selected = value.includes(goal.value);
          const Icon = goal.icon;

          return (
            <button
              key={goal.value}
              type="button"
              onClick={() => toggleGoal(goal.value)}
              className={`rounded-xl border p-4 text-left transition ${
                selected
                  ? "border-orange-500 bg-orange-50 ring-2 ring-orange-500"
                  : "hover:border-orange-300 hover:bg-muted"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-orange-50">
                  <Icon className="h-6 w-6 text-orange-600" />
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">
                      {goal.label}
                    </h3>

                    {selected && (
                      <span className="text-orange-500">
                        ✓
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-sm text-muted-foreground">
                    {goal.description}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}