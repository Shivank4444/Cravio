'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { getCountryFlag } from '@/lib/data';

export default function CountryCuisine({ areas }) {
  // Set initial state to false so it hides the extra rows
  const [showAll, setShowAll] = useState(false);
  const INITIAL_LIMIT = 30; // 5 rows of 6 columns

  // Slice the array if we aren't showing everything
  const displayedAreas = showAll ? areas : areas.slice(0, INITIAL_LIMIT);

  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {displayedAreas.map((area) => (
          <Link
            key={area.strCountry}
            href={`/recipes/cuisine/${area.strCountry.toLowerCase().replace(/\s+/g, '-')}`}
          >
            <div className="bg-stone-50 p-5 border-2 border-stone-200 hover:border-orange-600 hover:shadow-lg transition-all group cursor-pointer h-full flex items-center">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{getCountryFlag(area.strCountry)}</span>
                <span className="font-bold text-stone-900 group-hover:text-orange-600 transition-colors text-sm">
                  {area.strCountry}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Show More / Show Less Button */}
      {areas.length > INITIAL_LIMIT && (
        <div className="flex justify-center mt-10">
          <Button
            onClick={() => setShowAll(!showAll)}
            variant="outline"
            className="px-8 border-2 border-stone-200 text-stone-600 hover:border-orange-600 hover:text-orange-600 transition-colors"
          >
            {showAll
              ? 'Show Less'
              : `Show More (${areas.length - INITIAL_LIMIT} more)`}
          </Button>
        </div>
      )}
    </div>
  );
}