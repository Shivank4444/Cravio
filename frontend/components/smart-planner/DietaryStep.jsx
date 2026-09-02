import { useState } from "react";

const dietaryOptions = [
  "none",
  "vegetarian",
  "vegan",
  "eggetarian",
  "gluten-free",
  "Jain Friendly",
];

const allergiesList = [
  "peanuts",
  "tree-nuts",
  "dairy",
  "eggs",
  "gluten",
  "soy",
  "fish",
  "shellfish",
  "sesame",
];

export default function DietaryStep({
  dietaryPreference,
  allergies = [],
  dislikes = [],
  onChange,
}) {
  const [customDislike, setCustomDislike] = useState("");

  const toggleAllergy = (allergy) => {
    let updatedAllergies;

    if (allergies.includes(allergy)) {
      updatedAllergies = allergies.filter(
        (item) => item !== allergy
      );
    } else {
      updatedAllergies = [...allergies, allergy];
    }

    onChange({
      allergies: updatedAllergies,
    });
  };

  const addDislike = () => {
    const trimmedValue = customDislike.trim().toLowerCase();

    if (
      trimmedValue &&
      !dislikes.includes(trimmedValue)
    ) {
      onChange({
        dislikes: [...dislikes, trimmedValue],
      });

      setCustomDislike("");
    }
  };

  const removeDislike = (itemToRemove) => {
    onChange({
      dislikes: dislikes.filter(
        (item) => item !== itemToRemove
      ),
    });
  };

  return (
    <div>
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold">
          Any dietary preferences?
        </h2>

        <p className="mt-2 text-muted-foreground">
          We'll make sure your meal matches your preferences.
        </p>
      </div>

      {/* DIETARY PREFERENCE */}
      <div className="mb-8">
        <h3 className="mb-3 font-semibold">
          Dietary preference
        </h3>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {dietaryOptions.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() =>
                onChange({
                  dietaryPreference: option,
                })
              }
              className={`rounded-lg border px-4 py-3 capitalize transition ${
                dietaryPreference === option
                  ? "border-orange-500 bg-orange-50 ring-2 ring-orange-500"
                  : "hover:bg-muted"
              }`}
            >
              {option.replace("-", " ")}
            </button>
          ))}
        </div>
      </div>

      {/* ALLERGIES */}
      <div className="mb-8">
        <h3 className="mb-1 font-semibold">
          Allergies or ingredients to avoid
        </h3>

        <p className="mb-3 text-sm text-muted-foreground">
          Select all that apply.
        </p>

        <div className="flex flex-wrap gap-2">
          {allergiesList.map((allergy) => {
            const selected = allergies.includes(allergy);

            return (
              <button
                key={allergy}
                type="button"
                onClick={() => toggleAllergy(allergy)}
                className={`rounded-full border px-4 py-2 text-sm capitalize transition ${
                  selected
                    ? "border-orange-500 bg-orange-50"
                    : "hover:bg-muted"
                }`}
              >
                {selected && "✓ "}
                {allergy.replace("-", " ")}
              </button>
            );
          })}
        </div>
      </div>

      {/* DISLIKED FOODS */}
      <div>
        <h3 className="mb-1 font-semibold">
          Foods you don't like
        </h3>

        <p className="mb-3 text-sm text-muted-foreground">
          Add any ingredients you don't enjoy or want to avoid.
        </p>

        <div className="flex gap-2">
          <input
            type="text"
            value={customDislike}
            onChange={(e) =>
              setCustomDislike(e.target.value)
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addDislike();
              }
            }}
            placeholder="Example: mushrooms"
            className="flex-1 rounded-lg border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500"
          />

          <button
            type="button"
            onClick={addDislike}
            className="rounded-lg bg-orange-500 px-5 py-3 font-medium text-white"
          >
            Add
          </button>
        </div>

        {dislikes.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {dislikes.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => removeDislike(item)}
                className="rounded-full bg-muted px-4 py-2 text-sm hover:opacity-70"
              >
                {item} ×
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}