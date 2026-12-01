'use client';

import { HeartPulse, Flame, BedDouble, HandHeart } from 'lucide-react';
import Container from '../../Container';
import StatCard from '../Stats/Card';
import { useLang } from '@/app/components/LanguageProvider';
import { useTranslation } from '@/app/lib/translations';

const icons = [HandHeart, HeartPulse, BedDouble, Flame];

export default function Stats() {
  const { lang } = useLang();
  const tr = useTranslation(lang);

  return (
    <section className="py-20 bg-foreground">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-black mb-4 tracking-tight">{tr.stats.heading}</h2>
          <span className="text-md text-gray">{tr.stats.sub}</span>
        </div>
        <div className="flex flex-row max-md:flex-col items-start justify-between gap-6 max-md:gap-12">
          {tr.stats.items.map((item, index) => (
            <div key={index} className="flex-1 w-full">
              <StatCard
                value={item.value}
                label={item.label}
                description={item.desc}
                Icon={icons[index]}
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}