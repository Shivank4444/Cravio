/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ChefHat, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { toast } from 'sonner';

export default function HowToCookModal() {
  const router = useRouter();
  const [recipeName, setRecipeName] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!recipeName.trim()) {
      toast.error('Please enter a recipe name');
      return;
    }

    const isVegetarian = document.cookie.includes('vegMode=true');

    router.push(`/recipe?cook=${encodeURIComponent(recipeName.trim())}&veg=${isVegetarian}`);

    handleOpenChange(false);
  };

  const handleOpenChange = (open) => {
    setIsOpen(open);
    if (!open) {
      setRecipeName(''); // Reset input when closing
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <button className="hover:text-orange-600 transition-colors flex items-center gap-1.5 text-sm font-medium text-stone-600">
          <ChefHat className="w-4 h-4" />
          How to Cook?
        </button>
      </DialogTrigger>

      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif font-bold flex items-center gap-2">
            <ChefHat className="w-6 h-6 text-orange-600" />
            How to Cook?
          </DialogTitle>
          <DialogDescription>
            Enter any recipe name and our AI chef will guide you through the cooking process
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-4 space-y-6">
          {/* Recipe Input */}
          <label className="block text-sm font-medium text-stone-700 mb-2">
            What would you like to cook?
          </label>
          <div>
            <div className="relative">
              <input
                type="text"
                value={recipeName}
                onChange={(e) => setRecipeName(e.target.value)}
                placeholder="e.g., Chocolate Cake, Pasta"
                className="w-full px-4 py-3 pr-12 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-stone-900 placeholder:text-stone-400"
                autoFocus
              />
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
            </div>
          </div>

          {/* Examples */}
          <div className="bg-orange-50 rounded-xl p-4 border border-orange-100">
            <h4 className="text-sm font-semibold text-orange-900 mb-2">💡 Try These:</h4>
            <div className="flex flex-wrap gap-2">
              {['Paneer Tikka', 'Chocolate Brownies', 'Caesar Salad'].map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => setRecipeName(example)}
                  className="px-3 py-1 bg-white text-orange-700 border border-orange-200 rounded-full text-sm hover:bg-orange-100 transition-colors"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>

          <Button
            type="submit"
            disabled={!recipeName.trim()}
            className="flex-1 w-full bg-orange-600 hover:bg-orange-700 text-white h-12"
          >
            <ChefHat className="w-5 h-5 mr-2" />
            Get Recipe
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function VegModeToggle() {
  const router = useRouter();
  const [isVegetarian, setIsVegetarian] = useState(false);

  useEffect(() => {
    const isVeg = document.cookie.includes('vegMode=true');
    setIsVegetarian(isVeg);
  }, []);

  const toggleVeg = () => {
    const newValue = !isVegetarian;

    setIsVegetarian(newValue);
    document.cookie = `vegMode=${newValue}; path=/; max-age=31536000`; // Saves for 1 year
    router.refresh();
  };

  return (
    <div className="flex flex-col items-center justify-center">
      <span className="text-xs font-bold text-green-700 mb-1">VEG</span>

      <button
        type="button"
        onClick={toggleVeg}
        className={`relative w-10 h-5 rounded-full transition-colors ${
          isVegetarian ? 'bg-green-600' : 'bg-stone-300'
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${
            isVegetarian ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );
}
