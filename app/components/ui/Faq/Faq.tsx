'use client';

import Container from '../../Container';
import FAQItem from './Item';
import { useLang } from '@/app/components/LanguageProvider';
import { useTranslation } from '@/app/lib/translations';

export default function Faq() {
  const { lang } = useLang();
  const tr = useTranslation(lang);

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: tr.faq.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <section className="w-full py-20 bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Container className='bg-background'>
        {/* Hlavička sekce */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-black mb-4 tracking-tight">
            {tr.faq.heading}
          </h2>
          <span className="text-md text-gray max-w-2xl mx-auto block">
            {tr.faq.sub}
          </span>
        </div>

        {/* Seznam otázek - omezená šířka pro lepší čitelnost */}
        <div className="max-w-3xl mx-auto">
          {tr.faq.items.map((item, index) => (
            <FAQItem 
              key={index} 
              question={item.question} 
              answer={item.answer} 
            />
          ))}
        </div>
      </Container>
    </section>
  );
}