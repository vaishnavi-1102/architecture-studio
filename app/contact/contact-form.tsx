'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { postContact } from '@/lib/api';
import type { ContactPayload } from '@/lib/types';

const PROJECT_TYPES = [
  'Private Residence',
  'Commercial Building',
  'Interior Architecture',
  'Renovation / Adaptive Reuse',
  'Consultation',
  'Other',
];

export default function ContactForm() {
  const [form, setForm] = useState<ContactPayload>({
    name: '',
    email: '',
    phone: '',
    project_type: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [responseMsg, setResponseMsg] = useState('');

  const set = (field: keyof ContactPayload, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    const result = await postContact(form);
    setStatus(result.success ? 'success' : 'error');
    setResponseMsg(result.message);
  };

  const inputClass =
    'w-full bg-transparent border-b border-[#C8BFB5] text-[#1A1916] placeholder-[#B8B0A4] py-3 text-sm focus:outline-none focus:border-[#8B6645] transition-colors';

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div>
          <label className="label block mb-2">Full Name *</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => set('name', e.target.value)}
            placeholder="Your name"
            className={inputClass}
          />
        </div>
        <div>
          <label className="label block mb-2">Email Address *</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => set('email', e.target.value)}
            placeholder="your@email.com"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div>
          <label className="label block mb-2">Phone</label>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => set('phone', e.target.value)}
            placeholder="+1 (555) 000-0000"
            className={inputClass}
          />
        </div>
        <div>
          <label className="label block mb-2">Project Type</label>
          <select
            value={form.project_type}
            onChange={(e) => set('project_type', e.target.value)}
            className={`${inputClass} cursor-pointer bg-transparent`}
          >
            <option value="">Select type…</option>
            {PROJECT_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="label block mb-2">Message *</label>
        <textarea
          required
          rows={5}
          value={form.message}
          onChange={(e) => set('message', e.target.value)}
          placeholder="Tell us about your project, site, timeline, and budget…"
          className={`${inputClass} resize-none`}
        />
      </div>

      <div className="flex items-center gap-6">
        <button
          type="submit"
          disabled={status === 'sending' || status === 'success'}
          className="label px-10 py-4 bg-[#1A1916] text-white hover:bg-[#2E2C28] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {status === 'sending' ? 'Sending…' : status === 'success' ? 'Sent ✓' : 'Send Message'}
        </button>

        <AnimatePresence>
          {responseMsg && (
            <motion.p
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className={`text-sm ${status === 'success' ? 'text-[#8B6645]' : 'text-red-600'}`}
            >
              {responseMsg}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <p className="text-xs text-[#B8B0A4]">
        We respond to all enquiries within two business days.
      </p>
    </form>
  );
}
