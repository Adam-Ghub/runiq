import { cloneElement, type ReactElement } from 'react';
import { Check } from 'lucide-react';

interface SelectionCardProps {
  title: string;
  description?: string;
  benefits: readonly string[];
  icon: React.ReactNode;
  isSelected: boolean;
  onClick: () => void;
}

export const SelectionCard = ({ 
  title, 
  description, 
  benefits, 
  icon, 
  isSelected, 
  onClick 
}: SelectionCardProps) => {
  return (
    <div
      onClick={onClick}
      className={`relative cursor-pointer p-8 rounded-2xl border-2 transition-all duration-300 bg-foreground ${
        isSelected
          ? 'border-blue shadow-lg shadow-blue/10 ring-1 ring-blue'
          : 'border-black/6 dark:border-white/6 shadow-sm hover:border-black/10 dark:hover:border-white/10 hover:shadow-md'
      }`}
    >
      {/* Horní část: Ikona a vizuální indikátor výběru */}
      <div className="flex justify-between items-start mb-6">
        <div className={`p-3 rounded-xl ${isSelected ? 'bg-blue/10 text-blue' : 'bg-black/5 dark:bg-white/5 text-gray'}`}>
          {/* Tady se vykreslí ikona, kterou pošleš v props */}
          {cloneElement(icon as ReactElement<{ size?: number }>, { size: 32 })}
        </div>
        
        {/* Skrytý radio button efekt pro lepší UX */}
        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors
          ${isSelected ? 'border-blue bg-blue' : 'border-black/15 dark:border-white/15'}`}>
          {isSelected && <Check size={14} className="text-white" strokeWidth={3} />}
        </div>
      </div>

      {/* Textový obsah */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-black mb-2">{title}</h2>
        {description && <p className="text-gray text-sm">{description}</p>}
      </div>

      {/* Seznam benefitů s tvými modrými fajfkami */}
      <ul className="space-y-3">
        {benefits.map((benefit, index) => (
          <li key={index} className="flex items-start text-sm text-gray">
            <div className="mt-1 mr-3 shrink-0">
              {/* Tvoje ikonická modrá fajfka */}
              <div className="bg-blue/10 p-0.5 rounded-full">
                <Check size={12} className="text-blue" strokeWidth={3} />
              </div>
            </div>
            {benefit}
          </li>
        ))}
      </ul>
    </div>
  );
};