'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle } from 'lucide-react';
import Button from './ui/Button';

interface ContactFormProps {
  labels: {
    name: string;
    email: string;
    message: string;
    send: string;
  };
}

export default function ContactForm({ labels }: ContactFormProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [values, setValues] = useState({ name: '', email: '', message: '' });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('loading');
    // Simulate async submission
    await new Promise((r) => setTimeout(r, 1200));
    setStatus('success');
  }

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-12 text-center gap-4"
        role="status"
        aria-live="polite"
      >
        <CheckCircle size={48} className="text-titan-blue" aria-hidden="true" />
        <p className="text-white font-semibold text-lg">Zpráva odeslána!</p>
        <p className="text-white/50 text-sm">Ozveme se vám co nejdříve.</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Kontaktní formulář">
      <div className="space-y-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold uppercase tracking-widest text-white/50 mb-2"
          >
            {labels.name}
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            value={values.name}
            onChange={handleChange}
            required
            minLength={2}
            className="w-full bg-white/5 border border-white/10 text-white placeholder-white/30 px-4 py-3 text-sm focus:outline-none focus:border-titan-blue transition-colors"
            placeholder={labels.name}
            autoComplete="name"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold uppercase tracking-widest text-white/50 mb-2"
          >
            {labels.email}
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            value={values.email}
            onChange={handleChange}
            required
            className="w-full bg-white/5 border border-white/10 text-white placeholder-white/30 px-4 py-3 text-sm focus:outline-none focus:border-titan-blue transition-colors"
            placeholder={labels.email}
            autoComplete="email"
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs font-semibold uppercase tracking-widest text-white/50 mb-2"
          >
            {labels.message}
          </label>
          <textarea
            id="contact-message"
            name="message"
            value={values.message}
            onChange={handleChange}
            required
            rows={4}
            minLength={10}
            className="w-full bg-white/5 border border-white/10 text-white placeholder-white/30 px-4 py-3 text-sm focus:outline-none focus:border-titan-blue transition-colors resize-none"
            placeholder={labels.message}
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          size="md"
          isLoading={status === 'loading'}
          className="w-full gap-2"
        >
          <Send size={14} aria-hidden="true" />
          {labels.send}
        </Button>
      </div>
    </form>
  );
}
