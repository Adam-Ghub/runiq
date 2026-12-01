'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Icon } from 'lucide-react';
import { sneaker } from '@lucide/lab';
import Container from '../components/Container';
import { useLang } from './LanguageProvider';
import { useTranslation } from '@/app/lib/translations';

export default function Footer() {
  const { lang } = useLang();
  const tr = useTranslation(lang);

  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const pruvodceLinks = [
    { label: tr.nav.heartRate, href: '/tepove-zony' },
    { label: tr.nav.equipment, href: '/vybaveni' },
    { label: tr.nav.contact, href: '/kontakt' },
  ];

  const handleSubmit = async () => {
    if (!message.trim()) return;
    setStatus('loading');
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    });
    if (res.ok) {
      setStatus('success');
      setMessage('');
      setTimeout(() => setStatus('idle'), 3000);
    } else {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <footer className="bg-foreground border-t border-black/5 dark:border-white/5 py-8">
      <Container>
        <div className="flex items-center flex-row max-[500px]:flex-col justify-between gap-12">
          {/* Logo + tagline */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Icon iconNode={sneaker} className="w-6 h-6 text-blue" strokeWidth={2.5} />
              <span className="text-xl font-bold text-black tracking-tight">Runiq</span>
            </Link>
            <p className="text-gray leading-relaxed text-sm">
              {tr.footer.tagline} <br />
              {lang === 'cs' ? 'že ' : ''}<span className="font-black text-blue">{tr.footer.taglineHighlight}</span>
            </p>
          </div>

          <div className="flex items-start gap-10 w-full max-w-2xl justify-end flex-col sm:flex-row">
            {/* Nav links */}
            <div className="w-auto sm:pr-5">
              <h2 className="font-bold text-black mb-4 text-base">{tr.footer.guide}</h2>
              <div className="space-y-3">
                {pruvodceLinks.map((link) => (
                  <div key={link.href}>
                    <Link href={link.href} className="text-gray hover:text-blue transition-colors text-sm">
                      {link.label}
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick message */}
            <div className="flex flex-col justify-center w-full sm:w-[320px]">
              <label htmlFor="textarea-ve-footeru-pro-dotaz" className="font-bold text-black mb-2 pl-2 block">
                {tr.footer.question}
              </label>
              <div className="flex items-center gap-2 w-full">
                <textarea
                  id="textarea-ve-footeru-pro-dotaz"
                  rows={1}
                  placeholder={tr.footer.placeholder}
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  className="flex-1 min-w-0 px-4 py-2.5 rounded-xl border border-black/10 dark:border-white/10 bg-background focus:outline-none focus:ring-2 focus:ring-blue/20 focus:border-blue transition-all placeholder:text-gray/50 resize-none text-sm text-black"
                />
                <button
                  onClick={handleSubmit}
                  disabled={status === 'loading'}
                  className="shrink-0 px-4 py-2.5 bg-blue text-white font-bold rounded-xl text-sm hover:opacity-90 cursor-pointer transition-opacity disabled:opacity-60"
                >
                  {status === 'loading' ? tr.footer.sending : status === 'success' ? tr.footer.sent : tr.footer.send}
                </button>
              </div>
              {status === 'error' && (
                <p className="text-red-500 text-xs mt-1 pl-2">{tr.footer.error}</p>
              )}
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
