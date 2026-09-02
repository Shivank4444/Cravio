'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChefHat, ArrowLeft } from 'lucide-react';
import { generateSmartPlan } from '@/actions/smartplanner.actions';

export default function SmartPlanLoadingPage() {
  const router = useRouter();
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (hasStarted) return;

    const savedPreferences = sessionStorage.getItem('smartPlanPreferences');

    if (!savedPreferences) {
      router.push('/planner');
      return;
    }

    setHasStarted(true);

    const generatePlan = async () => {
      try {
        const preferences = JSON.parse(savedPreferences);

        const result = await generateSmartPlan(preferences);

        console.log('SMART PLANNER RESULT:', result);

        if (result.success && result.recipes) {
          sessionStorage.setItem('smartPlannerRecipes', JSON.stringify(result.recipes));

          router.push('/planner/recipes');
        } else {
          console.error('Failed to generate Smart Plan:', result);

          router.push('/planner');
        }
      } catch (error) {
        console.error('SMART PLANNER ERROR:', error);

        router.push('/planner');
      }
    };

    generatePlan();
  }, [router, hasStarted]);

  return (
    <div className="min-h-screen bg-stone-50 pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <button
          type="button"
          onClick={() => router.push('/planner')}
          className="mb-5 flex items-center gap-2 text-sm font-medium text-stone-600 hover:text-orange-600"
        >
          <ArrowLeft size={18} />
          Back to Smart Planner
        </button>

        {/* PAGE HEADER */}
        <div className="mb-12">
          <div className="flex items-center gap-5">
            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-green-50 border-2 border-green-200">
              <ChefHat className="h-8 w-8 text-green-700" />
            </div>

            <div>
              <h1 className="text-4xl font-bold text-stone-900">What Can I Cook?</h1>

              <p className="text-lg text-stone-600">
                AI-powered recipe suggestions based on your preferences
              </p>
            </div>
          </div>
        </div>

        {/* LOADING CONTENT */}
        <div className="flex flex-col items-center justify-center py-24 text-center">
          {/* SPINNER */}
          <div className="mb-8 h-14 w-14 animate-spin rounded-full border-4 border-stone-200 border-t-green-600" />

          <h2 className="text-3xl font-bold text-stone-900">Finding Perfect Recipes...</h2>

          <p className="mt-3 text-lg text-stone-600">
            Our AI chef is creating recipes based on your preferences
          </p>
          
        </div>
      </div>
    </div>
  );
}
