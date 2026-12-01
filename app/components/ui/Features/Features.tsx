'use client';

import { Heart, Footprints } from 'lucide-react';
import Container from '../../Container';
import FeatureCard from './Card';
import { useLang } from '@/app/components/LanguageProvider';
import { useTranslation } from '@/app/lib/translations';

export default function Features() {
  const { lang } = useLang();
  const tr = useTranslation(lang);

  const features = [
    { title: tr.features.title1, description: tr.features.desc1, linkText: tr.features.link1, linkHref: '/tepove-zony', icon: Heart },
    { title: tr.features.title2, description: tr.features.desc2, linkText: tr.features.link2, linkHref: '/vybaveni', icon: Footprints },
  ];

  return (
    <section className="py-20 bg-background">
      <Container>
        <div className="grid grid-cols-3 max-md:grid-cols-1 gap-4 max-md:gap-6">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              title={feature.title}
              description={feature.description}
              linkText={feature.linkText}
              linkHref={feature.linkHref}
              Icon={feature.icon}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}