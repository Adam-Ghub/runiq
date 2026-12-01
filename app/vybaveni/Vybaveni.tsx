'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { 
  Route, 
  Mountain, 
  Trees, 
  Zap, 
  Dumbbell, 
  Trophy, 
  ArrowLeft,
  CheckCircle2,
  Banknote,
  Wallet
} from 'lucide-react';

// --- IMPORTY TVÝCH KOMPONENT ---
import { SelectionCard } from './_components/SelectionCard';
import { getRecommendedShoes } from './_lib/data';
import { useLang } from '@/app/components/LanguageProvider';
import { useTranslation } from '@/app/lib/translations';

// Dynamický import výsledků pro snížení počátečního bundlu
const SelectedShoe = dynamic(() => import('./_components/SelectedShoe').then(mod => mod.SelectedShoe), {
  ssr: false,
  loading: () => <div className="py-20 text-center text-gray animate-pulse font-medium">Načítám... / Loading...</div>
});

export default function Vybaveni() {
  const { lang } = useLang();
  const tr = useTranslation(lang);

  const [currentStep, setCurrentStep] = useState(0);
  const [selections, setSelections] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [allDone, setAllDone] = useState(false);

  const localizedSteps = [
    {
      id: 1,
      key: 'surface',
      title: tr.quiz.steps[0]?.title || 'Kde budeš nejčastěji běhat?',
      description: tr.quiz.steps[0]?.description || 'Povrch určuje typ podrážky a míru tlumení.',
      options: [
        { id: 'road', title: tr.quiz.steps[0]?.options[0]?.title || 'Silnice', benefits: tr.quiz.steps[0]?.options[0]?.benefits || [], icon: <Route /> },
        { id: 'trail', title: tr.quiz.steps[0]?.options[1]?.title || 'Trail', benefits: tr.quiz.steps[0]?.options[1]?.benefits || [], icon: <Mountain /> },
        { id: 'hybrid', title: tr.quiz.steps[0]?.options[2]?.title || 'Kombinace', benefits: tr.quiz.steps[0]?.options[2]?.benefits || [], icon: <Trees /> },
      ]
    },
    {
      id: 2,
      key: 'goal',
      title: tr.quiz.steps[1]?.title || 'Jaký je tvůj hlavní cíl?',
      description: tr.quiz.steps[1]?.description || 'Pomůžeme ti vybrat botu s ideální váhou a dynamikou.',
      options: [
        { id: 'daily', title: tr.quiz.steps[1]?.options[0]?.title || 'Denní trénink', benefits: tr.quiz.steps[1]?.options[0]?.benefits || [], icon: <Dumbbell /> },
        { id: 'speed', title: tr.quiz.steps[1]?.options[1]?.title || 'Rychlost a závod', benefits: tr.quiz.steps[1]?.options[1]?.benefits || [], icon: <Zap /> },
        { id: 'long', title: tr.quiz.steps[1]?.options[2]?.title || 'Dlouhé běhy / Ultra', benefits: tr.quiz.steps[1]?.options[2]?.benefits || [], icon: <Trophy /> },
      ]
    },
    {
      id: 3,
      key: 'price',
      title: tr.quiz.steps[2]?.title || 'Jaký je tvůj rozpočet?',
      description: tr.quiz.steps[2]?.description || 'Kvalitní boty jsou investicí do tvého zdraví a radosti z pohybu.',
      options: [
        { id: 'budget', title: tr.quiz.steps[2]?.options[0]?.title || '2 000 – 4 000 Kč', benefits: tr.quiz.steps[2]?.options[0]?.benefits || [], icon: <Wallet /> },
        { id: 'midrange', title: tr.quiz.steps[2]?.options[1]?.title || '4 000 – 6 000 Kč', benefits: tr.quiz.steps[2]?.options[1]?.benefits || [], icon: <Banknote /> },
        { id: 'premium', title: tr.quiz.steps[2]?.options[2]?.title || '6 000 Kč a více', benefits: tr.quiz.steps[2]?.options[2]?.benefits || [], icon: <Zap /> },
      ]
    }
  ];

  const stepData = localizedSteps[currentStep];

  const handleSelect = (optionId: string) => {
    const updatedSelections = { ...selections, [stepData.key]: optionId };
    setSelections(updatedSelections);

    if (currentStep < localizedSteps.length - 1) {
      setTimeout(() => setCurrentStep(currentStep + 1), 400);
    } else {
      setAllDone(true);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setSelections({});
    setShowResults(false);
    setAllDone(false);
  };

  // 2. ZOBRAZENÍ VÝSLEDKŮ
  if (showResults) {
    const recommendedShoes = getRecommendedShoes(selections);
    return (
      <div className="max-w-6xl mx-auto py-12 px-6">
        <SelectedShoe results={recommendedShoes} onReset={handleReset} />
      </div>
    );
  }

  // 3. ZOBRAZENÍ KVÍZU
  return (
    <main className="min-h-screen bg-background animate-in fade-in duration-300">
      <div className="max-w-6xl mx-auto pt-12 px-6">
        <div className="flex items-center justify-between mb-8">
          <div className="w-30 animate-pulse bg-gray/5 h-2 rounded-full max-sm:hidden" />

          <div className="flex space-x-2">
            {localizedSteps.map((_, index) => (
              <div 
                key={index}
                className={`h-2 w-12 rounded-full transition-all duration-500 ${index <= currentStep ? 'bg-blue' : 'bg-gray/10'}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => {
                if (allDone) {
                  setAllDone(false);
                } else {
                  setCurrentStep(currentStep - 1);
                }
              }}
              disabled={currentStep === 0 && !allDone}
              className="flex items-center text-gray hover:text-blue transition-colors font-medium cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:text-gray"
            >
              <ArrowLeft size={20} className="mr-2" /> {tr.quiz.back}
            </button>
            <div className="text-sm font-bold text-gray">{`${tr.quiz.step} ${currentStep + 1} ${tr.quiz.of} 3`}</div>
          </div>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-black mb-4 tracking-tight">{stepData.title}</h1>
          <p className="text-lg text-gray max-w-2xl mx-auto leading-relaxed">{stepData.description}</p>
        </div>

        <div className="grid grid-cols-3 max-md:grid-cols-1 gap-8 pb-20">
          {allDone ? (
            <div className="col-span-3 flex flex-col items-center justify-center py-16 gap-6 animate-in fade-in duration-500">
              <div className="flex items-center gap-3 text-green-600">
                <CheckCircle2 size={48} />
              </div>
              <h2 className="text-2xl font-black text-black">{tr.quiz.allDoneTitle}</h2>
              <p className="text-gray text-center max-w-md leading-relaxed">{tr.quiz.allDoneDesc}</p>
              <button
                onClick={() => setShowResults(true)}
                className="mt-4 bg-blue hover:bg-blue/90 text-white font-black py-4 px-12 rounded-2xl transition-all cursor-pointer shadow-lg shadow-blue/20 text-lg hover:scale-105 active:scale-95"
              >
                {tr.quiz.showResults}
              </button>
            </div>
          ) : (
            stepData.options.map((option) => (
              <SelectionCard
                key={option.id}
                title={option.title}
                benefits={option.benefits}
                icon={option.icon}
                isSelected={selections[stepData.key] === option.id}
                onClick={() => handleSelect(option.id)}
              />
            ))
          )}
        </div>
      </div>
    </main>
  );
}
