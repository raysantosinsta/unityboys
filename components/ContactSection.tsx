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

const DEFAULT_SUBJECT = 'Contato Geral';
const STORAGE_KEY = 'unity_boys_inquiries_v1';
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
      setError('Por favor, informe seu nome.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Por favor, informe um e-mail válido.');
      return;
    }

    if (message.trim().length < 10) {
      setError('Escreva uma mensagem curta com pelo menos 10 caracteres.');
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
        setError(data.error || 'Não foi possível enviar sua mensagem. Tente novamente.');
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
      onSubjectChange(DEFAULT_SUBJECT);
      onClearPrefill();
    } catch {
      setError('Erro de conexão ao enviar. Tente novamente.');
    } finally {
      setSubmitting(false);
    }
  };

  const channels = [
    {
      key: 'pedidos',
      label: 'Pedidos & Peças',
      title: 'Vista a Unity',
      description: 'Dúvidas sobre disponibilidade, tamanhos e envios.',
      presetSubject: 'Pedidos & Peças',
      presetMessage: 'Olá Unity Boys! Quero saber mais sobre as peças disponíveis.',
    },
    {
      key: 'parcerias',
      label: 'Parcerias & Collabs',
      title: 'Construa Com a Gente',
      description: 'Projetos criativos, eventos e colaborações.',
      presetSubject: 'Parcerias & Collabs',
      presetMessage: 'Olá Unity Boys! Gostaria de conversar sobre uma parceria.',
    },
    {
      key: 'comunidade',
      label: 'Comunidade',
      title: '@unityboys',
      description: 'Mande sua mensagem, história ou registro com a marca.',
      copyValue: '@unityboys',
      presetSubject: 'Comunidade Unity Boys',
      presetMessage: 'Olá Unity Boys! Quero fazer parte da comunidade.',
    },
  ];

  return (
    <section
      id="contact"
      className="w-full max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-20 flex flex-col gap-10 border-t border-[#E5E5E5]"
    >
      <h2 className="unity-display-xl text-[#CE0000] uppercase text-balance">
        Faça Parte da Unity
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-8">
          {channels.map((item) => (
            <div key={item.key} className="flex flex-col gap-1.5">
              <span className="text-[14px] uppercase tracking-[0.06em] text-[#CE0000]">
                {item.label}
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onSubjectChange(item.presetSubject);
                    onMessageChange(item.presetMessage);
                  }}
                  className="text-left text-[22px] md:text-[24px] leading-tight uppercase text-black hover:text-[#A00000] transition-colors cursor-pointer"
                >
                  {item.title}
                </button>
                {item.copyValue && (
                  <button
                    type="button"
                    onClick={() => handleCopy(item.copyValue!, item.key)}
                    aria-label={`Copiar ${item.copyValue}`}
                    className="inline-flex items-center justify-center w-8 h-8 text-[#595959] hover:text-black transition-colors cursor-pointer"
                  >
                    {copiedKey === item.key ? (
                      <Check className="w-4 h-4 text-[#CE0000]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                )}
              </div>
              <p className="text-[14px] leading-[1.45] text-[#595959]">
                {item.description}
              </p>
            </div>
          ))}

          {recentInquiries.length > 0 && (
            <div className="pt-6 border-t border-[#E5E5E5] flex flex-col gap-3">
              <span className="text-[12px] uppercase tracking-[0.08em] text-[#595959]">
                Mensagens Enviadas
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
            <h3 className="unity-headline-md text-black uppercase">
              Mande uma Mensagem
            </h3>
            {subject !== DEFAULT_SUBJECT && (
              <button
                type="button"
                onClick={() => {
                  onSubjectChange(DEFAULT_SUBJECT);
                  onClearPrefill();
                }}
                className="inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[0.08em] text-[#CE0000] hover:text-black transition-colors cursor-pointer"
              >
                <span>Assunto: {subject}</span>
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
            <label className="flex flex-col gap-1.5">
              <span className="text-[14px] uppercase tracking-[0.05em] text-black">
                Nome
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Seu nome"
                className="w-full bg-[#F7F7F7] border border-[#E5E5E5] text-black placeholder:text-[#595959] px-4 py-3.5 text-[16px] rounded-none focus:outline-none focus:border-black transition-colors"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[14px] uppercase tracking-[0.05em] text-black">
                E-mail
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="voce@exemplo.com"
                className="w-full bg-[#F7F7F7] border border-[#E5E5E5] text-black placeholder:text-[#595959] px-4 py-3.5 text-[16px] rounded-none focus:outline-none focus:border-black transition-colors"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[14px] uppercase tracking-[0.05em] text-black">
                Telefone ou WhatsApp (opcional)
              </span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(00) 00000-0000"
                className="w-full bg-[#F7F7F7] border border-[#E5E5E5] text-black placeholder:text-[#595959] px-4 py-3.5 text-[16px] rounded-none tabular-nums focus:outline-none focus:border-black transition-colors"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[14px] uppercase tracking-[0.05em] text-black">
                Mensagem
              </span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => onMessageChange(e.target.value)}
                placeholder="Conta pra gente qual peça você curtiu ou como quer somar com a Unity Boys..."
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
                {submitting ? 'Enviando...' : 'Enviar Mensagem'}
              </button>

              {confirmation && (
                <p
                  role="status"
                  className="text-[15px] text-[#A00000] tabular-nums"
                >
                  Mensagem recebida ({confirmation.referenceId}) — obrigado por
                  falar com a Unity Boys.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
