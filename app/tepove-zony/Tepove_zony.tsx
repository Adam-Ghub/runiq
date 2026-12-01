"use client";

import { useState, useRef, useEffect } from "react";
import dynamic from "next/dynamic";
import Container from "../components/Container";
import Heading from "../components/Heading";
import { useLang } from "../components/LanguageProvider";
import { useTranslation } from "@/app/lib/translations";

const CalculatorPage = dynamic(() => import("./_components/Calculator"), {
  ssr: true,
  loading: () => <div className="w-full max-w-xl h-[400px] bg-foreground rounded-3xl animate-pulse" />
});

const ZonesLoadingPlaceholder = ({ loadingText }: { loadingText: string }) => (
  <div className="py-20 text-center text-gray animate-pulse font-medium" role="status" aria-live="polite">
    {loadingText}
  </div>
);

const Zones = dynamic(() => import("./_components/Zones"), {
  ssr: false,
  loading: () => <div className="py-20 text-center text-gray animate-pulse font-medium">...</div>,
});

export default function TepoveZonyClient() {
  const { lang } = useLang();
  const tr = useTranslation(lang);

  const [age, setAge] = useState("25");
  const [restingHR, setRestingHR] = useState("60");
  const [isMaxHREnabled, setIsMaxHREnabled] = useState(false);
  const [maxHRInput, setMaxHRInput] = useState("185");
  
  const resultsRef = useRef<HTMLDivElement>(null);
  const zonesTriggerRef = useRef<HTMLDivElement>(null);
  const [shouldLoadZones, setShouldLoadZones] = useState(false);
  
  const [calculatedData, setCalculatedData] = useState({
    age: 25,
    restingHR: 60,
    isMaxHREnabled: false,
    maxHRInput: 185,
    clickCount: 0 
  });

  useEffect(() => {
    if (calculatedData.clickCount > 0 && resultsRef.current) {
      resultsRef.current.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      });
    }
  }, [calculatedData]);

  useEffect(() => {
    if (shouldLoadZones || !zonesTriggerRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadZones(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" }
    );

    observer.observe(zonesTriggerRef.current);

    return () => observer.disconnect();
  }, [shouldLoadZones]);

  const handleCalculate = () => {
    setCalculatedData(prev => ({
      age: Number(age) || 0,
      restingHR: Number(restingHR) || 0,
      isMaxHREnabled: isMaxHREnabled,
      maxHRInput: Number(maxHRInput) || 0,
      clickCount: prev.clickCount + 1 
    }));
  };

  return (
    <>
      <section className="pt-12 pb-6 md:pt-20 lg:pt-32">
        <Container className="flex flex-col items-center justify-center w-full">
          <Heading
            title={tr.hrPage.title}
            titleHighlight={tr.hrPage.highlight}
            description={tr.hrPage.description}
          />
        </Container>
      </section>

      <section className="flex items-center justify-center relative pb-12 md:pb-20">
        <Container className="flex flex-col items-center justify-center w-full">
          <CalculatorPage 
            age={age} 
            setAge={setAge} 
            restingHR={restingHR} 
            setRestingHR={setRestingHR}
            isMaxHREnabled={isMaxHREnabled}
            setIsMaxHREnabled={setIsMaxHREnabled}
            maxHRInput={maxHRInput}
            setMaxHRInput={setMaxHRInput}
            onCalculate={handleCalculate} 
          />
        </Container>
      </section>

      <div ref={resultsRef} className="scroll-mt-10">
        <section className="py-12 md:py-20 bg-foreground">
          <div ref={zonesTriggerRef}>
            {shouldLoadZones ? (
              <Zones 
                age={calculatedData.age} 
                restingHR={calculatedData.restingHR}
                isMaxHREnabled={calculatedData.isMaxHREnabled}
                maxHROverride={calculatedData.maxHRInput}
              />
            ) : (
              <ZonesLoadingPlaceholder loadingText={tr.zones.loading} />
            )}
          </div>
        </section>
      </div>
    </>
  );
}
