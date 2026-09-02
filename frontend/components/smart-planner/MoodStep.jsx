import {
  Soup,
  Flame,
  Salad,
  Heart,
  PartyPopper,
  House,
  Sparkles,
  Shuffle,
} from "lucide-react";

const moods = [
  {
    value: "comforting",
    icon: Soup,
    label: "Comforting",
  },
  {
    value: "spicy",
    icon: Flame,
    label: "Spicy",
  },
  {
    value: "fresh-light",
    icon: Salad,
    label: "Fresh & Light",
  },
  {
    value: "cozy",
    icon: Heart,
    label: "Cozy",
  },
  {
    value: "fun",
    icon: PartyPopper,
    label: "Something Fun",
  },
  {
    value: "homemade",
    icon: House,
    label: "Homemade",
  },
  {
    value: "special",
    icon: Sparkles,
    label: "Something Special",
  },
  {
    value: "surprise",
    icon: Shuffle,
    label: "Surprise Me",
  },
];

export default function MoodStep({ value = [], onChange }) {
  const toggleMood = (mood) => {
    if (value.includes(mood)) {
      onChange(value.filter((item) => item !== mood));
    } else {
      onChange([...value, mood]);
    }
  };

  return (
    <div>
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold">
          What are you in the mood for?
        </h2>

        <p className="mt-2 text-muted-foreground">
          Pick one or more vibes for your meal.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {moods.map((mood) => {
          const selected = value.includes(mood.value);
          const Icon = mood.icon;

          return (
            <button
              key={mood.value}
              type="button"
              onClick={() => toggleMood(mood.value)}
              className={`rounded-xl border p-4 text-center transition ${
                selected
                  ? "border-orange-500 bg-orange-50 ring-2 ring-orange-500"
                  : "hover:border-orange-300 hover:bg-muted"
              }`}
            >
              <div className="flex justify-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-orange-50">
                  <Icon className="h-6 w-6 text-orange-600" />
                </div>
              </div>

              <p className="mt-2 text-sm font-medium">
                {mood.label}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}