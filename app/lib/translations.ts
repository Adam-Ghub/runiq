import type { Lang } from '@/app/components/LanguageProvider';

export const t = {
  cs: {
    nav: {
      heartRate: 'Tepové zóny',
      equipment: 'Vybavení',
      contact: 'Kontakt',
    },
    header: {
      toggleMenu: 'Přepnout menu',
      toDark: 'Přepnout na tmavý režim',
      toLight: 'Přepnout na světlý režim',
      toEnglish: 'Switch to English',
      toCzech: 'Přepnout do češtiny',
    },
    footer: {
      tagline: 'V běhání se s námi neztratíte. Ukážeme vám, že ',
      taglineHighlight: 'začít je jednodušší, než si myslíte!',
      guide: 'Průvodce',
      contact: 'Kontakt',
      question: 'Máte dotaz?',
      placeholder: 'Napište nám...',
      send: 'Odeslat',
      sending: '...',
      sent: 'Odesláno!',
      error: 'Něco se pokazilo, zkuste to znovu.',
    },
    hero: {
      slides: [
        {
          title: 'Trénujte ve správné',
          titleHighlight: 'intenzitě',
          description:
            'Vypočítejte si tepové zóny pomocí Karvonenovy metody. Spalujte tuky v zóně 2, budujte kondici a vyhněte se přetrénování – online a zdarma.',
          ctaText: 'Vypočítat tepové zóny',
        },
        {
          title: 'Boty přesně pro',
          titleHighlight: 'váš běh',
          description:
            'Nevíte, jaké boty na běh vybrat? Odpovězte na 3 otázky a náš kvíz vám doporučí ideální běžecké boty – pro silnici, trail i závodní tratě.',
          ctaText: 'Vybrat boty',
        },
      ],
    },
    features: {
      title1: 'Tepové Zóny',
      desc1: 'Vypočítáme vám tepové zóny pro lepší efektivitu tréninků a správné řízení vaší intenzity.',
      link1: 'jak na výpočet',
      title2: 'Vybavení na běh',
      desc2: 'Doporučíme běžecké boty pro každý povrch. Správné tlumení chrání klouby a předchází zraněním.',
      link2: 'Vybrat boty',
    },
    stats: {
      heading: 'Proč se vyplatí vyběhnout?',
      sub: 'Vědecky podložená fakta, která mění pohled na běhání.',
      items: [
        { value: '+3 roky', label: 'Dlouhověkost v každém kroku', desc: 'Pravidelný pohyb prodlužuje očekávanou délku života.' },
        { value: '-30 %', label: 'Srdce jako zvon', desc: 'Výrazné snížení rizika kardiovaskulárních onemocnění.' },
        { value: '+15 %', label: 'Kvalitnější spánek', desc: 'Rychlejší usínání a více času v hluboké, regenerační fázi spánku.' },
        { value: '400-900 kcal', label: 'Efektivní spalování kalorií', desc: 'Jeden z nejlepších způsobů spalování kalorií.' },
      ],
    },
    faq: {
      heading: 'Často kladené otázky',
      sub: 'Vše, co potřebujete vědět o tréninku, tepových zónách a správném vybavení na běh.',
      items: [
        {
          question: 'Co dělat, když mě při běhu začne píchat v boku?',
          answer: 'Píchání v boku je nejčastěji signál, že dýcháte příliš mělce nebo běžíte příliš rychle. Okamžitou pomocí je zpomalit do chůze, hluboce dýchat do břicha. Jakmile se váš dech uklidní, bolest obvykle rychle zmizí.',
        },
        {
          question: 'Proč všichni mluví o „Zóně 2" a musím v ní běhat i já?',
          answer: 'Zóna 2 je tempo, při kterém vaše tělo učíte efektivně pracovat s kyslíkem a spalovat tuky. Přestože se výsledky dostaví až po několika týdnech, je to nejlepší cesta k budování vytrvalosti bez zbytečného vyčerpání.',
        },
        {
          question: 'Jaká je ideální strava před během?',
          answer: 'Před během volte lehce stravitelné sacharidy, jako je banán, ovesná kaše nebo pečivo s marmaládou. Ideální je jíst zhruba 1,5 až 2 hodiny před vyběhnutím, aby vaše tělo mělo dostatek energie, ale žaludek nebyl plný. Správné načasování jídla je individuální.',
        },
        {
          question: 'Jak začít běhat a nevzdat to po prvním běhu?',
          answer: 'Nejdůležitější je vědět, že ze začátku je naprosto v pořádku přecházet do chůze. Právě střídání běhu a chůze je nejlepší způsob, jak si tělo postupně zvykne na zátěž, až se postupem času přirozeně propracujete k plynulému běhu. Klíčem je trpělivost a radost z každého pohybu.',
        },
        {
          question: 'Jaké vybavení potřebuji do začátku?',
          answer: 'Základem jsou kvalitní běžecké boty, které ochrání vaše klouby, a sportovní oblečení, které odvádí pot. Pro efektivní trénink jsou pak skvělým pomocníkem hodinky s měřením tepu, díky kterým si snadno pohlídáte správnou intenzitu a své pokroky.',
        },
      ],
    },
    calculator: {
      title: 'Kalkulačka tepových zón',
      toggleLabel: 'Znám svůj maximální tep',
      maxHR: 'Max. tep',
      age: 'Věk',
      restingHR: 'Klidový tep',
      tooltipTitle: 'Co je klidový tep?',
      tooltipText: 'Tepová frekvence měřená v naprostém klidu. Nejlépe ráno po probuzení.',
      calculate: 'Vypočítat zóny',
      formula: 'Výpočet je orientační a vychází z Karvonenova vzorce.',
    },
    zones: {
      heading: 'Vaše tepové zóny pro běh',
      sub: 'Výpočet tepových zón pro běhání.',
      loading: 'Načítám zóny…',
      zones: [
        { name: 'Velmi lehké', desc: 'Velmi lehký pohyb, chůze nebo protažení.', benefits: ['Aktivní regenerace', 'Snížení stresu', 'Zlepšení prokrvení'] },
        { name: 'Vytrvalost', desc: 'Základní vytrvalost. Pálení tuku a budování srdce.', benefits: ['Maximální spalování tuků', 'Budování aerobního základu', 'Posílení srdce'] },
        { name: 'Aerobní', desc: 'Tempo maratonu. Zlepšení kondice a kapacity plic.', benefits: ['Zlepšení aerobní kapacity', 'Efektivnější dýchání', 'Zvýšení výdrže'] },
        { name: 'Anaerobní', desc: 'Tvrdý trénink pro zvýšení rychlosti a prahu únavy.', benefits: ['Zvýšení rychlosti', 'Tolerance laktátu', 'Síla nohou'] },
        { name: 'Maximální', desc: 'Krátké sprinty. Špičkový výkon organismu.', benefits: ['Zvýšení VO2 max', 'Nervosvalová koordinace', 'Explozivní síla'] },
      ],
    },
    quiz: {
      back: 'Zpět',
      step: 'KROK',
      of: '/',
      steps: [
        {
          title: 'Kde budeš nejčastěji běhat?',
          description: 'Povrch určuje typ podrážky a míru tlumení.',
          options: [
            { title: 'Silnice', benefits: ['Hladký asfalt a beton', 'Vysoká návratnost energie', 'Dlouhá životnost podrážky'] },
            { title: 'Trail', benefits: ['Nezpevněné lesní cesty', 'Agresivní grip (špunty)', 'Ochrana prstů a stability'] },
            { title: 'Kombinace', benefits: ['Univerzální vzorek', 'Přechody asfalt ↔ les', 'Ideální pro parky a cyklostezky'] },
          ],
        },
        {
          title: 'Jaký je tvůj hlavní cíl?',
          description: 'Pomůžeme ti vybrat botu s ideální váhou a dynamikou.',
          options: [
            { title: 'Denní trénink', benefits: ['Maximální komfort', 'Ochrana kloubů', 'Pro každodenní kilometry'] },
            { title: 'Rychlost a závod', benefits: ['Extrémně lehká váha', 'Karbonový plát / tuhost', 'Pro osobní rekordy'] },
            { title: 'Dlouhé běhy / Ultra', benefits: ['Maximální tlumení', 'Šetří nohy při únavě', 'Pro běhy nad 90 minut'] },
          ],
        },
        {
          title: 'Jaký je tvůj rozpočet?',
          description: 'Kvalitní boty jsou investicí do tvého zdraví a radosti z pohybu.',
          options: [
            { title: '2 000 – 4 000 Kč', benefits: ['Ideální volba pro začátečníky', 'Skvělý poměr ceny a výkonu'] },
            { title: '4 000 – 6 000 Kč', benefits: ['Pokročilé technologie a tlumení', 'Vhodné pro pravidelný trénink'] },
            { title: '6 000 Kč a více', benefits: ['Karbonové pláty a nízká váha', 'Maximální výkon pro rekordy'] },
          ],
        },
      ],
      allDoneTitle: 'Všechno vybráno!',
      allDoneDesc: 'Máme všechno, co potřebujeme. Klikni níže a zobrazíme ti nejlepší boty přímo pro tebe.',
      showResults: 'Zobrazit doporučené boty',
    },
    shoe: {
      bestMatch: 'Tvoje nejlepší shoda',
      reset: 'Zkusit jiný výběr',
    },
    shoes: {
      tags: {
        road: 'Silnice',
        trail: 'Trail',
        hybrid: 'Kombinace',
        daily: 'Denní trénink',
        speed: 'Rychlost a závod',
        long: 'Dlouhé běhy / Ultra',
        standard: 'Standardní střih',
        wide: 'Široký střih',
        stability: 'Stabilní došlap',
      },
      nike_pegasus_40: {
        name: 'Pegasus 40',
        pros: ['Univerzální dříč', 'Legendární odolnost', 'Skvělá cena'],
        priceRange: '2 800 - 3 400 Kč',
        description: 'Nejoblíbenější bota na světě. Zvládne asfalt i lehké polní cesty. Ideální pro ty, co chtějí jedny boty na všechno.',
      },
      adidas_adizero_sl: {
        name: 'Adizero SL',
        pros: ['Velmi lehká', 'Pevné usazení nohy', 'Rychlá odezva'],
        priceRange: '2 500 - 3 200 Kč',
        description: 'Vstupenka do světa rychlosti od Adidasu. Lehká bota, která tě v tréninku pošle dopředu.',
      },
      asics_cumulus_25: {
        name: 'Gel-Cumulus 25',
        pros: ['PureGEL™ technologie', 'Měkký došlap', 'Pohodlný svršek'],
        priceRange: '3 200 - 3 900 Kč',
        description: 'Klasika pro každodenní polykání kilometrů. Skvěle tlumí a odpouští chyby v technice.',
      },
      hoka_clifton_9: {
        name: 'Clifton 9',
        pros: ['Maximální tlumení', 'Kolébkový tvar podrážky', 'Pohodlí'],
        priceRange: '4 200 - 4 800 Kč',
        description: 'Měkkost, kterou si zamiluješ. Hoka Clifton je synonymem pro komfortní běh, který šetří tvoje klouby.',
      },
      asics_kayano_30: {
        name: 'Gel-Kayano 30',
        pros: ['Nejlepší podpora na trhu', '4D Guidance System', 'Prémiové materiály'],
        priceRange: '4 800 - 5 500 Kč',
        description: 'Král stability. Pokud se ti bortí klenba nebo šlapeš dovnitř (pronace), tohle je nejlepší volba pro tvé zdraví.',
      },
      on_cloudmonster: {
        name: 'Cloudmonster',
        pros: ['Unikátní design', 'Masivní tlumení', 'Švýcarská kvalita'],
        priceRange: '4 500 - 5 200 Kč',
        description: 'Výrazný vzhled a ještě výraznější tlumení. Cloudmonster tě doslova vystřelí do dalšího kroku.',
      },
      nike_vaporfly_3: {
        name: 'Vaporfly 3',
        pros: ['Karbonový plát', 'Extrémní návratnost energie', 'Neuvěřitelná lehkost'],
        priceRange: '6 500 - 7 500 Kč',
        description: 'Zbraň pro tvoje osobní rekordy. Bota, která změnila svět maratonu. Jen pro ty, co chtějí být nejrychlejší.',
      },
      hoka_speedgoat_5: {
        name: 'Speedgoat 5',
        pros: ['Vibram® podrážka', 'Extrémní grip', 'Ochrana v terénu'],
        priceRange: '4 000 - 4 600 Kč',
        description: 'Nejlepší trailová bota současnosti. Podrží tě na kamenech, v blátě i na kořenech.',
      },
    },
    contactPage: {
      heading: 'Napište nám zprávu',
      sub: 'Máte dotaz ohledně běhání, tepových zón nebo výběru běžeckých bot? Neváhejte nás kontaktovat.',
      formTitle: 'Kontaktní formulář',
      namePlaceholder: 'Jan Novák',
      nameLabel: 'Vaše jméno a příjmení',
      emailLabel: 'Váš e-mail',
      messageLabel: 'Vaše zpráva',
      messagePlaceholder: 'Jak vám můžeme pomoci?',
      send: 'Odeslat',
      sending: 'Odesílám...',
      sent: 'Odesláno!',
    },
    hrPage: {
      title: 'Vypočítejte si své',
      highlight: 'tepové zóny',
      description: 'Zadejte věk a klidový tep. Kalkulačka tepových zón spočítá vaše tréninkové zóny podle Karvonenovy metody – ideální intenzita pro spalování tuků, vytrvalost i rychlost.',
    },
    equipmentPage: {
      heading: 'Výběr běžeckých bot',
    },
  },

  en: {
    nav: {
      heartRate: 'Heart Rate Zones',
      equipment: 'Equipment',
      contact: 'Contact',
    },
    header: {
      toggleMenu: 'Toggle menu',
      toDark: 'Switch to dark mode',
      toLight: 'Switch to light mode',
      toEnglish: 'Switch to English',
      toCzech: 'Switch to Czech',
    },
    footer: {
      tagline: "With us, you won't get lost in running. We'll show you that ",
      taglineHighlight: 'starting is easier than you think!',
      guide: 'Guide',
      contact: 'Contact',
      question: 'Got a question?',
      placeholder: 'Write to us...',
      send: 'Send',
      sending: '...',
      sent: 'Sent!',
      error: 'Something went wrong, please try again.',
    },
    hero: {
      slides: [
        {
          title: 'Train at the right',
          titleHighlight: 'intensity',
          description:
            'Calculate your heart rate zones using the Karvonen method. Burn fat in zone 2, build fitness and avoid overtraining – online and free.',
          ctaText: 'Calculate heart rate zones',
        },
        {
          title: 'Shoes made for',
          titleHighlight: 'your run',
          description:
            "Not sure which running shoes to choose? Answer 3 questions and our quiz will recommend the ideal shoes – for road, trail or racing.",
          ctaText: 'Choose shoes',
        },
      ],
    },
    features: {
      title1: 'Heart Rate Zones',
      desc1: 'We calculate your heart rate zones for better training efficiency and correct intensity management.',
      link1: 'How to calculate',
      title2: 'Running Equipment',
      desc2: 'We recommend running shoes for every surface. Proper cushioning protects your joints and prevents injuries.',
      link2: 'Choose shoes',
    },
    stats: {
      heading: 'Why is it worth going for a run?',
      sub: 'Science-backed facts that change the way you see running.',
      items: [
        { value: '+3 years', label: 'Longevity in every step', desc: 'Regular exercise extends life expectancy.' },
        { value: '-30%', label: 'Heart like a bell', desc: 'Significant reduction in cardiovascular disease risk.' },
        { value: '+15%', label: 'Better sleep', desc: 'Faster sleep onset and more time in deep, restorative sleep.' },
        { value: '400–900 kcal', label: 'Efficient calorie burn', desc: 'One of the best ways to burn calories.' },
      ],
    },
    faq: {
      heading: 'Frequently Asked Questions',
      sub: 'Everything you need to know about training, heart rate zones and the right running gear.',
      items: [
        {
          question: 'What should I do when I get a side stitch while running?',
          answer: 'A side stitch is most often a sign that you are breathing too shallowly or running too fast. The immediate remedy is to slow down to a walk and breathe deeply into your belly. Once your breathing calms down, the pain usually disappears quickly.',
        },
        {
          question: 'Why does everyone talk about "Zone 2" and do I need to run in it too?',
          answer: 'Zone 2 is the pace at which you train your body to efficiently use oxygen and burn fat. Although results take a few weeks to appear, it is the best way to build endurance without unnecessary exhaustion.',
        },
        {
          question: 'What is the ideal pre-run nutrition?',
          answer: 'Before running, choose easily digestible carbohydrates such as a banana, oatmeal or toast with jam. It is ideal to eat about 1.5 to 2 hours before your run so your body has enough energy but your stomach is not full. The right meal timing is individual.',
        },
        {
          question: 'How do I start running without giving up after the first run?',
          answer: 'The most important thing to know is that it is perfectly fine to walk at the beginning. Alternating running and walking is the best way for your body to gradually adapt to the load, until you naturally progress to continuous running. The key is patience and enjoyment of every movement.',
        },
        {
          question: 'What equipment do I need to get started?',
          answer: 'The foundation is quality running shoes that protect your joints, and sports clothing that wicks sweat. For efficient training, a heart rate monitor watch is a great help, allowing you to easily track the right intensity and your progress.',
        },
      ],
    },
    calculator: {
      title: 'Heart Rate Zone Calculator',
      toggleLabel: 'I know my maximum heart rate',
      maxHR: 'Max HR',
      age: 'Age',
      restingHR: 'Resting HR',
      tooltipTitle: 'What is resting heart rate?',
      tooltipText: 'Heart rate measured in complete rest. Best measured in the morning after waking up.',
      calculate: 'Calculate zones',
      formula: 'The calculation is approximate and based on the Karvonen formula.',
    },
    zones: {
      heading: 'Your heart rate zones for running',
      sub: 'Heart rate zone calculation for running.',
      loading: 'Loading zones…',
      zones: [
        { name: 'Very light', desc: 'Very light movement, walking or stretching.', benefits: ['Active recovery', 'Stress reduction', 'Improved circulation'] },
        { name: 'Endurance', desc: 'Basic endurance. Fat burning and heart building.', benefits: ['Maximum fat burning', 'Building aerobic base', 'Heart strengthening'] },
        { name: 'Aerobic', desc: 'Marathon pace. Improved fitness and lung capacity.', benefits: ['Improved aerobic capacity', 'More efficient breathing', 'Increased endurance'] },
        { name: 'Anaerobic', desc: 'Hard training to increase speed and fatigue threshold.', benefits: ['Increased speed', 'Lactate tolerance', 'Leg strength'] },
        { name: 'Maximum', desc: 'Short sprints. Peak performance of the organism.', benefits: ['Increased VO2 max', 'Neuromuscular coordination', 'Explosive power'] },
      ],
    },
    quiz: {
      back: 'Back',
      step: 'STEP',
      of: '/',
      steps: [
        {
          title: 'Where will you run most often?',
          description: 'The surface determines the type of sole and level of cushioning.',
          options: [
            { title: 'Road', benefits: ['Smooth asphalt and concrete', 'High energy return', 'Long outsole lifespan'] },
            { title: 'Trail', benefits: ['Unpaved forest paths', 'Aggressive grip (lugs)', 'Toe and stability protection'] },
            { title: 'Mixed', benefits: ['Versatile tread pattern', 'Transitions asphalt ↔ forest', 'Ideal for parks and cycle paths'] },
          ],
        },
        {
          title: 'What is your main goal?',
          description: 'We will help you choose a shoe with the ideal weight and dynamics.',
          options: [
            { title: 'Daily training', benefits: ['Maximum comfort', 'Joint protection', 'For everyday kilometres'] },
            { title: 'Speed & racing', benefits: ['Extremely light weight', 'Carbon plate / stiffness', 'For personal records'] },
            { title: 'Long runs / Ultra', benefits: ['Maximum cushioning', 'Saves legs when tired', 'For runs over 90 minutes'] },
          ],
        },
        {
          title: 'What is your budget?',
          description: 'Quality shoes are an investment in your health and joy of movement.',
          options: [
            { title: '€80 – €160', benefits: ['Ideal choice for beginners', 'Great price-to-performance ratio'] },
            { title: '€160 – €240', benefits: ['Advanced technologies and cushioning', 'Suitable for regular training'] },
            { title: '€240+', benefits: ['Carbon plates and low weight', 'Maximum performance for records'] },
          ],
        },
      ],
      allDoneTitle: 'All selected!',
      allDoneDesc: 'We have everything we need. Click below and we will show you the best shoes just for you.',
      showResults: 'Show recommended shoes',
    },
    shoe: {
      bestMatch: 'Your best match',
      reset: 'Try a different selection',
    },
    shoes: {
      tags: {
        road: 'Road',
        trail: 'Trail',
        hybrid: 'Mixed',
        daily: 'Daily training',
        speed: 'Speed & Race',
        long: 'Long runs / Ultra',
        standard: 'Standard fit',
        wide: 'Wide fit',
        stability: 'Stability',
      },
      nike_pegasus_40: {
        name: 'Pegasus 40',
        pros: ['Universal workhorse', 'Legendary durability', 'Great price'],
        priceRange: '€110 - €135',
        description: 'The most popular running shoe in the world. Handles asphalt and light gravel paths. Ideal for those who want one shoe for everything.',
      },
      adidas_adizero_sl: {
        name: 'Adizero SL',
        pros: ['Very lightweight', 'Secure foot lockdown', 'Fast response'],
        priceRange: '€100 - €125',
        description: 'A gateway to the world of speed from Adidas. A lightweight shoe that propels you forward during training.',
      },
      asics_cumulus_25: {
        name: 'Gel-Cumulus 25',
        pros: ['PureGEL™ technology', 'Soft landing', 'Comfortable upper'],
        priceRange: '€125 - €155',
        description: 'A classic for everyday miles. Excellent cushioning that forgives technical errors.',
      },
      hoka_clifton_9: {
        name: 'Clifton 9',
        pros: ['Maximum cushioning', 'Meta-Rocker sole geometry', 'Unrivaled comfort'],
        priceRange: '€165 - €190',
        description: 'Softness you will fall in love with. Hoka Clifton is synonymous with a comfortable run that protects your joints.',
      },
      asics_kayano_30: {
        name: 'Gel-Kayano 30',
        pros: ['Best support on the market', '4D Guidance System', 'Premium materials'],
        priceRange: '€190 - €215',
        description: 'The king of stability. If your arch collapses or you overpronate, this is the best choice for your health.',
      },
      on_cloudmonster: {
        name: 'Cloudmonster',
        pros: ['Unique design', 'Massive cushioning', 'Swiss engineering'],
        priceRange: '€180 - €205',
        description: 'Striking look and even more striking cushioning. The Cloudmonster will literally spring you into your next stride.',
      },
      nike_vaporfly_3: {
        name: 'Vaporfly 3',
        pros: ['Carbon fiber plate', 'Extreme energy return', 'Unbelievable lightness'],
        priceRange: '€260 - €300',
        description: 'A weapon for your personal records. The shoe that redefined the marathon world. Only for those who want to be the fastest.',
      },
      hoka_speedgoat_5: {
        name: 'Speedgoat 5',
        pros: ['Vibram® outsole', 'Extreme grip', 'Rugged trail protection'],
        priceRange: '€160 - €185',
        description: 'The ultimate trail shoe. Keeps you safe on rocks, mud, and exposed tree roots.',
      },
    },
    contactPage: {
      heading: 'Send us a message',
      sub: 'Have a question about running, heart rate zones or choosing running shoes? Do not hesitate to contact us.',
      formTitle: 'Contact Form',
      namePlaceholder: 'John Smith',
      nameLabel: 'Your full name',
      emailLabel: 'Your email',
      messageLabel: 'Your message',
      messagePlaceholder: 'How can we help you?',
      send: 'Send',
      sending: 'Sending...',
      sent: 'Sent!',
    },
    hrPage: {
      title: 'Calculate your',
      highlight: 'heart rate zones',
      description: 'Enter your age and resting heart rate. The calculator will compute your training zones using the Karvonen method – ideal intensity for fat burning, endurance and speed.',
    },
    equipmentPage: {
      heading: 'Running Shoe Finder',
    },
  },
} as const;

export function useTranslation(lang: Lang) {
  return t[lang];
}
