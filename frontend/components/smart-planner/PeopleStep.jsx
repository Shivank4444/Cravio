import {
  User,
  Users,
  UsersRound,
  Utensils,
} from "lucide-react";

const peopleOptions = [
  {
    value: 1,
    icon: User,
    title: "Just Me",
    description: "Cooking for yourself",
  },
  {
    value: 2,
    icon: Users,
    title: "2 People",
    description: "Perfect for a couple",
  },
  {
    value: 4,
    icon: UsersRound,
    title: "3–4 People",
    description: "Family or small group",
  },
  {
    value: 6,
    icon: Utensils,
    title: "5+ People",
    description: "Cooking for a group",
  },
];

export default function PeopleStep({ value, onChange }) {
  return (
    <div>
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold">
          Who are you cooking for?
        </h2>

        <p className="mt-2 text-muted-foreground">
          We'll adjust ingredient quantities for you.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {peopleOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`rounded-xl border p-5 text-left transition ${
              value === option.value
                ? "border-orange-500 bg-orange-50 ring-2 ring-orange-500"
                : "hover:border-orange-300 hover:bg-muted"
            }`}
          >
            <div className="mb-3">
              <option.icon
                className={`h-7 w-7 ${
                  value === option.value
                    ? "text-orange-600"
                    : "text-stone-500"
                }`}
                strokeWidth={2}
              />
            </div>

            <h3 className="font-semibold">
              {option.title}
            </h3>

            <p className="mt-1 text-sm text-muted-foreground">
              {option.description}
            </p>
          </button>
        ))}
      </div>

      <div className="mt-6">
        <label className="mb-2 block text-sm font-medium">
          Or enter a custom number
        </label>

        <input
          type="number"
          min="1"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full rounded-lg border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500"
          placeholder="Number of people"
        />
      </div>
    </div>
  );
}