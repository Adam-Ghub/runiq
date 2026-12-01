'use client';

import { useState } from 'react';
import { Mail } from 'lucide-react';
import { useLang } from '@/app/components/LanguageProvider';
import { useTranslation } from '@/app/lib/translations';

const Contact = () => {
  const { lang } = useLang();
  const tr = useTranslation(lang);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message }),
    });

    if (res.ok) {
      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
      setTimeout(() => setStatus('idle'), 3000);
    } else {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <div className="w-full">
      {/* Page Header (moved here for instant bilingual translation) */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-black mb-4">
          {tr.contactPage.heading}
        </h1>
        <p className="text-gray text-base max-md:text-lg max-w-2xl mx-auto leading-relaxed">
          {tr.contactPage.sub}
        </p>
      </div>

      <div className="bg-foreground lg:max-w-5xl mx-auto rounded-3xl shadow-sm border border-black/6 dark:border-white/6 overflow-hidden flex flex-row max-md:flex-col">
        {/* Left Side - Form */}
        <div className="flex flex-col w-full p-12 max-sm:p-6 border-r max-md:border-r-0 max-md:border-b border-black/6 dark:border-white/6">
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-blue/10 p-2 rounded-lg">
              <Mail className="w-5 h-5 text-blue" />
            </div>
            <h2 className="text-xl font-bold text-black dark:text-white">{tr.contactPage.formTitle}</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 max-lg:grid-cols-1 gap-6">
              <div className="space-y-2">
                <label htmlFor="contact-name" className="text-sm font-semibold pl-2 text-black cursor-pointer">{tr.contactPage.nameLabel}</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder={tr.contactPage.namePlaceholder}
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full px-4 py-3 mt-2 rounded-xl border border-black/10 dark:border-white/10 bg-background text-black focus:outline-none focus:ring-2 focus:ring-blue/20 focus:border-blue transition-all placeholder:text-gray/40 lg:w-full"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-email" className="text-sm font-semibold pl-2 text-black cursor-pointer">{tr.contactPage.emailLabel}</label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="name@email.cz"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full px-4 py-3 mt-2 rounded-xl border border-black/10 dark:border-white/10 bg-background text-black focus:outline-none focus:ring-2 focus:ring-blue/20 focus:border-blue transition-all placeholder:text-gray/40 lg:w-full"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="contact-message" className="text-sm font-semibold pl-2 text-black cursor-pointer">{tr.contactPage.messageLabel}</label>
              <textarea
                id="contact-message"
                rows={3}
                placeholder={tr.contactPage.messagePlaceholder}
                value={message}
                onChange={e => setMessage(e.target.value)}
                required
                className="w-full px-4 py-3 mt-2 rounded-xl border border-black/10 dark:border-white/10 bg-background text-black focus:outline-none focus:ring-2 focus:ring-blue/20 focus:border-blue transition-all placeholder:text-gray/40 resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full bg-blue text-white font-bold py-4 rounded-xl hover:opacity-90 cursor-pointer transition-opacity shadow-lg shadow-blue/20 uppercase tracking-wide disabled:opacity-60"
            >
              {status === 'loading' ? tr.contactPage.sending : status === 'success' ? tr.contactPage.sent : tr.contactPage.send}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
