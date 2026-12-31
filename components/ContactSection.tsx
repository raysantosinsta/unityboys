'use client';

import { useState, useSyncExternalStore, FormEvent } from 'react';
import { Check, Copy, X } from 'lucide-react';

export interface SavedInquiry {
  referenceId: string;
  subject: string;
  name: string;
  submittedAt: string;
}

interface ContactSectionProps {
  subject: string;
  message: string;
  onSubjectChange: (value: string) => void;
  onMessageChange: (value: string) => void;
  onClearPrefill: () => void;
}

const STORAGE_KEY = 'nimb_inquiries_v1';
const EMPTY_INQUIRIES: SavedInquiry[] = [];
let cachedRaw: string | null = null;
let cachedParsed: SavedInquiry[] = EMPTY_INQUIRIES;

const listeners = new Set<() => void>();

function subscribeInquiries(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener('storage', onStorage);
  };
}

function getInquiriesSnapshot(): SavedInquiry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_INQUIRIES;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw) as unknown;
    cachedParsed = Array.isArray(parsed)
      ? (parsed as SavedInquiry[]).slice(0, 3)
      : EMPTY_INQUIRIES;
    return cachedParsed;
  } catch {
    return EMPTY_INQUIRIES;
  }
}

function getServerSnapshot(): SavedInquiry[] {
  return EMPTY_INQUIRIES;
}

function persistInquiries(next: SavedInquiry[]) {
  try {
    const raw = JSON.stringify(next);
    window.localStorage.setItem(STORAGE_KEY, raw);
    cachedRaw = raw;
    cachedParsed = next;
    listeners.forEach((fn) => fn());
  } catch {
    // ignore storage errors
  }
}

export function ContactSection({
  subject,
  message,
  onSubjectChange,
  onMessageChange,
  onClearPrefill,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<SavedInquiry | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const recentInquiries = useSyncExternalStore(
    subscribeInquiries,
    getInquiriesSnapshot,
    getServerSnapshot
  );

  const handleCopy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 1800);
    } catch {
      // clipboard unavailable
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setConfirmation(null);

    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    if (message.trim().length < 10) {
      setError('Please include a short message (at least 10 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, subject, message }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        referenceId?: string;
        submittedAt?: string;
      };

      if (!res.ok || !data.ok || !data.referenceId) {
        setError(data.error || 'Could not send your message. Please try again.');
        return;
      }

      const saved: SavedInquiry = {
        referenceId: data.referenceId,
        subject,
        name: name.trim(),
        submittedAt: data.submittedAt || new Date().toISOString(),
      };

      setConfirmation(saved);
      const next = [saved, ...recentInquiries].slice(0, 3);
      persistInquiries(next);

      setName('');
      setEmail('');
      setPhone('');
      onMessageChange('');
      onSubjectChange('General Inquiry');
      onClearPrefill();
    } catch {
      setError('Network error while sending message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const contacts = [
    {
      key: 'general',
      label: 'General Inquiry',
      display: 'hello@nimb.com',
      href: 'mailto:hello@nimb.com',
      tabular: false,
    },
    {
      key: 'collab',
      label: 'For Collaborations',
      display: 'collab@nimb.com',
      href: 'mailto:collab@nimb.com',
      tabular: false,
    },
    {
      key: 'support',
      label: 'Customer Support',
      display: '+1 (604) 440-6640',
      href: 'tel:+16044406640',
      tabular: true,
    },
  ];

  return (
    <section
      id="contact"
      className="w-full max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-20 flex flex-col gap-10 border-t border-[#E5E5E5]"
    >
      <h2 className="nimb-display-xl text-[#CE0000] uppercase text-balance">
        Your Message Matters
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-8">
          {contacts.map((item) => (
            <div key={item.key} className="flex flex-col gap-1.5">
              <span className="text-[14px] uppercase tracking-[0.06em] text-[#CE0000]">
                {item.label}
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={item.href}
                  className={`text-[22px] md:text-[24px] leading-tight text-black hover:text-[#A00000] transition-colors ${
                    item.tabular ? 'tabular-nums' : 'uppercase'
                  }`}
                >
                  {item.display}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(item.display, item.key)}
                  aria-label={`Copy ${item.display}`}
                  className="inline-flex items-center justify-center w-8 h-8 text-[#595959] hover:text-black transition-colors cursor-pointer"
                >
                  {copiedKey === item.key ? (
                    <Check className="w-4 h-4 text-[#CE0000]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          ))}

          {recentInquiries.length > 0 && (
            <div className="pt-6 border-t border-[#E5E5E5] flex flex-col gap-3">
              <span className="text-[12px] uppercase tracking-[0.08em] text-[#595959]">
                Recent Sent Inquiries
              </span>
              <ul className="flex flex-col gap-2 text-[14px]">
                {recentInquiries.map((inq) => (
                  <li
                    key={inq.referenceId}
                    className="flex items-center justify-between gap-4 border-b border-[#E5E5E5] pb-2"
                  >
                    <span className="truncate text-black">{inq.subject}</span>
                    <span className="text-[12px] text-[#595959] tabular-nums shrink-0">
                      {inq.referenceId}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="nimb-headline-md text-black uppercase">
              Start the Conversation
            </h3>
            {subject !== 'General Inquiry' && (
              <button
                type="button"
                onClick={() => {
                  onSubjectChange('General Inquiry');
                  onClearPrefill();
                }}
                className="inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[0.08em] text-[#CE0000] hover:text-black transition-colors cursor-pointer"
              >
                <span>Re: {subject}</span>
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
            <label className="flex flex-col gap-1.5">
              <span className="text-[14px] uppercase tracking-[0.05em] text-black">
                Name
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full bg-[#F7F7F7] border border-[#E5E5E5] text-black placeholder:text-[#595959] px-4 py-3.5 text-[16px] rounded-none focus:outline-none focus:border-black transition-colors"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[14px] uppercase tracking-[0.05em] text-black">
                Email
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-[#F7F7F7] border border-[#E5E5E5] text-black placeholder:text-[#595959] px-4 py-3.5 text-[16px] rounded-none focus:outline-none focus:border-black transition-colors"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[14px] uppercase tracking-[0.05em] text-black">
                Phone
              </span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (604) 000-0000"
                className="w-full bg-[#F7F7F7] border border-[#E5E5E5] text-black placeholder:text-[#595959] px-4 py-3.5 text-[16px] rounded-none tabular-nums focus:outline-none focus:border-black transition-colors"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[14px] uppercase tracking-[0.05em] text-black">
                Message
              </span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => onMessageChange(e.target.value)}
                placeholder="Tell us about your project or inquiry..."
                className="w-full bg-[#F7F7F7] border border-[#E5E5E5] text-black placeholder:text-[#595959] px-4 py-3.5 text-[16px] rounded-none focus:outline-none focus:border-black transition-colors resize-y"
              />
            </label>

            {error && (
              <p role="alert" className="text-[14px] text-[#BA1A1A]">
                {error}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center bg-black text-white px-8 py-4 text-[15px] leading-none uppercase tracking-[0.06em] hover:bg-[#CE0000] disabled:opacity-60 transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A00000]"
              >
                {submitting ? 'Sending...' : 'Send a Message'}
              </button>

              {confirmation && (
                <p
                  role="status"
                  className="text-[15px] text-[#A00000] tabular-nums"
                >
                  Message received ({confirmation.referenceId}) — our studio will
                  reply shortly.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
