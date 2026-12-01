'use client';

import { useState } from 'react';
import Image from 'next/image';
import { CheckCircle2, RefreshCcw, Trophy, Tag, Gauge, Map } from 'lucide-react';
import { Shoe } from '../_lib/data';
import { useLang } from '@/app/components/LanguageProvider';
import { useTranslation } from '@/app/lib/translations';

interface SelectedShoeProps {
  results: (Shoe & { matchScore: number })[];
  onReset: () => void;
}

export const SelectedShoe = ({ results, onReset }: SelectedShoeProps) => {
  const { lang } = useLang();
  const tr = useTranslation(lang);
  const [winnerIndex, setWinnerIndex] = useState(0);

  const winner = results[winnerIndex];
  const alternatives = results.filter((_, i) => i !== winnerIndex);

  if (!winner) return null;

  // Localize winner properties safely with type assertions
  const winnerTrans = tr.shoes[winner.id as keyof typeof tr.shoes] as any;
  const localizedWinner = {
    ...winner,
    name: (winnerTrans?.name || winner.name) as string,
    description: (winnerTrans?.description || winner.description) as string,
    pros: (winnerTrans?.pros || winner.pros) as string[],
    priceRange: (winnerTrans?.priceRange || winner.priceRange) as string,
    surface: tr.shoes.tags[winner.surface as keyof typeof tr.shoes.tags] || winner.surface,
    goal: tr.shoes.tags[winner.goal as keyof typeof tr.shoes.tags] || winner.goal,
    fit: tr.shoes.tags[winner.fit as keyof typeof tr.shoes.tags] || winner.fit,
  };

  // Localize alternative shoes safely
  const localizedAlternatives = alternatives.map(shoe => {
    const shoeTrans = tr.shoes[shoe.id as keyof typeof tr.shoes] as any;
    return {
      ...shoe,
      name: (shoeTrans?.name || shoe.name) as string,
      surface: tr.shoes.tags[shoe.surface as keyof typeof tr.shoes.tags] || shoe.surface,
      goal: tr.shoes.tags[shoe.goal as keyof typeof tr.shoes.tags] || shoe.goal,
    };
  });

  return (
    <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
      {/* HLAVNÍ VÍTĚZ */}
      <div className="mb-12">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Trophy className="text-blue" size={24} />
          <span className="text-blue font-bold uppercase tracking-widest text-sm">{tr.shoe.bestMatch}</span>
        </div>

        <div className="bg-foreground rounded-[2.5rem] border-2 border-blue p-12 max-md:p-8 shadow-2xl shadow-blue/10 relative overflow-hidden">
          {/* Match Score Badge */}
          <div className="absolute top-0 right-0 bg-blue text-white px-10 py-4 rounded-bl-4xl font-black text-2xl">
            {localizedWinner.matchScore}%
          </div>

          <div className="grid grid-cols-2 max-lg:grid-cols-1 gap-12 items-center">
            {/* OBRÁZEK */}
            <div className="relative h-105 rounded-3xl overflow-hidden max-lg:mt-16">
              <Image
                src={localizedWinner.image}
                alt={`${localizedWinner.brand} ${localizedWinner.name}`}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </div>

            {/* DETAILY */}
            <div>
              <span className="text-blue font-bold uppercase tracking-widest text-sm">{localizedWinner.brand}</span>
              <h2 className="text-5xl font-black text-black mb-4">{localizedWinner.name}</h2>
              
              {/* TECHNICKÉ PARAMETRY (Štítky) */}
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="flex items-center gap-1.5 bg-black/6 dark:bg-white/6 text-gray px-3 py-1.5 rounded-full text-xs font-bold uppercase">
                  <Map size={14} /> {localizedWinner.surface}
                </span>
                <span className="flex items-center gap-1.5 bg-black/6 dark:bg-white/6 text-gray px-3 py-1.5 rounded-full text-xs font-bold uppercase">
                  <Gauge size={14} /> {localizedWinner.goal}
                </span>
                <span className="flex items-center gap-1.5 bg-black/6 dark:bg-white/6 text-gray px-3 py-1.5 rounded-full text-xs font-bold uppercase">
                  <Tag size={14} /> {localizedWinner.fit}
                </span>
              </div>

              <p className="text-gray text-lg mb-8 leading-relaxed">
                {localizedWinner.description}
              </p>

              {/* PROS (Výhody) */}
              <div className="grid grid-cols-1 gap-3 mb-10">
                {localizedWinner.pros.map((pro: string, i: number) => (
                  <div key={i} className="flex items-center gap-3 text-black dark:text-white font-semibold bg-blue/6 dark:bg-blue/10 p-3 rounded-xl border border-blue/8 dark:border-blue/15">
                    <CheckCircle2 className="text-blue shrink-0" size={20} />
                    {pro}
                  </div>
                ))}
                {/* CENA */}
                <div className="flex items-center gap-3 text-black dark:text-white font-semibold bg-blue/6 dark:bg-blue/10 p-3 rounded-xl border border-blue/8 dark:border-blue/15">
                  <CheckCircle2 className="text-blue shrink-0" size={20} />
                  <span className="whitespace-nowrap">{localizedWinner.priceRange}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ALTERNATIVNÍ MOŽNOSTI (Menší karty) */}
      {localizedAlternatives.length > 0 && (
        <div className="grid grid-cols-2 max-md:grid-cols-1 gap-6 mb-12">
          {localizedAlternatives.map(shoe => (
            <div
              key={shoe.id}
              onClick={() => setWinnerIndex(results.indexOf(results.find(r => r.id === shoe.id)!))}
              className="bg-foreground border border-black/6 dark:border-white/6 p-6 rounded-3xl flex items-center gap-6 shadow-sm hover:shadow-md dark:hover:shadow-none dark:hover:border-white/10 transition-all duration-300 cursor-pointer hover:scale-[1.03]"
            >
              <Image src={shoe.image} alt={`${shoe.brand} ${shoe.name}`} width={96} height={96} className="object-contain shrink-0" />
              <div className="flex-1">
                <span className="text-[10px] font-bold text-blue uppercase tracking-widest">{shoe.brand}</span>
                <h4 className="text-lg font-bold text-black leading-tight mb-2">{shoe.name}</h4>
                <div className="flex gap-1">
                  <span className="text-[9px] bg-black/6 dark:bg-white/6 px-2 py-0.5 rounded text-gray font-bold uppercase">{shoe.surface}</span>
                  <span className="text-[9px] bg-black/6 dark:bg-white/6 px-2 py-0.5 rounded text-gray font-bold uppercase">{shoe.goal}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-blue font-black text-sm">{shoe.matchScore}%</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* RESET TLAČÍTKO */}
      <div className="flex justify-center">
        <button 
          onClick={onReset}
          className="flex items-center gap-2 text-gray hover:text-blue font-bold py-4 px-8 rounded-2xl transition-all cursor-pointer hover:scale-105 active:scale-95 duration-200"
        >
          <RefreshCcw size={20} /> {tr.shoe.reset}
        </button>
      </div>
    </div>
  );
};