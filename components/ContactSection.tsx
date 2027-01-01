'use client';

import { useState, useSyncExternalStore, FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, X } from 'lucide-react';
import { BRAND_LINKS } from '@/data/nimb';

export interface SavedInquiry {
  referenceId: string;
  subject: string;
  name: string;
  submittedAt: string;
  whatsappUrl?: string;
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

function buildWhatsAppUrl(params: {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}): string {
  const lines = [
    'Olá Unity Boys! Vim pelo site.',
    '',
    `*Assunto:* ${params.subject}`,
    `*Nome:* ${params.name}`,
  ];
  if (params.email) lines.push(`*E-mail:* ${params.email}`);
  if (params.phone) lines.push(`*Telefone:* ${params.phone}`);
  lines.push('', params.message);

  return `https://wa.me/${BRAND_LINKS.whatsappNumber}?text=${encodeURIComponent(
    lines.join('\n')
  )}`;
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

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setConfirmation(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setError('Por favor, informe seu nome.');
      return;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Por favor, informe um e-mail válido.');
      return;
    }

    if (trimmedMessage.length < 5) {
      setError('Escreva uma mensagem curta antes de continuar para o WhatsApp.');
      return;
    }

    const whatsappUrl = buildWhatsAppUrl({
      name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      subject,
      message: trimmedMessage,
    });

    const referenceId = `UB-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const saved: SavedInquiry = {
      referenceId,
      subject,
      name: trimmedName,
      submittedAt: new Date().toISOString(),
      whatsappUrl,
    };

    setConfirmation(saved);
    persistInquiries([saved, ...recentInquiries].slice(0, 3));

    // Open WhatsApp directly from the user gesture using an anchor tag
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();

    setName('');
    setEmail('');
    setPhone('');
    onMessageChange('');
    onSubjectChange(DEFAULT_SUBJECT);
    onClearPrefill();
  };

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
          <div className="flex flex-col gap-1.5">
            <span className="text-[14px] uppercase tracking-[0.06em] text-[#CE0000]">
              WhatsApp Direto
            </span>
            <div className="flex items-center gap-3">
              <a
                href={`https://wa.me/${BRAND_LINKS.whatsappNumber}?text=${encodeURIComponent(
                  BRAND_LINKS.whatsappDefaultMessage
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[22px] md:text-[24px] leading-tight tabular-nums text-black hover:text-[#A00000] transition-colors"
              >
                {BRAND_LINKS.whatsappDisplay}
              </a>
              <button
                type="button"
                onClick={() => handleCopy(BRAND_LINKS.whatsappNumber, 'whatsapp')}
                aria-label="Copiar número do WhatsApp"
                className="inline-flex items-center justify-center w-8 h-8 text-[#595959] hover:text-black transition-colors cursor-pointer"
              >
                {copiedKey === 'whatsapp' ? (
                  <Check className="w-4 h-4 text-[#CE0000]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
            <p className="text-[14px] leading-[1.45] text-[#595959]">
              Atendimento para pedidos, tamanhos, disponibilidade e parcerias.
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-[14px] uppercase tracking-[0.06em] text-[#CE0000]">
              Instagram Oficial
            </span>
            <div className="flex items-center gap-3">
              <a
                href={BRAND_LINKS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[22px] md:text-[24px] leading-tight text-black hover:text-[#A00000] transition-colors"
              >
                {BRAND_LINKS.instagramHandle}
              </a>
              <button
                type="button"
                onClick={() => handleCopy(BRAND_LINKS.instagramHandle, 'instagram')}
                aria-label="Copiar arroba do Instagram"
                className="inline-flex items-center justify-center w-8 h-8 text-[#595959] hover:text-black transition-colors cursor-pointer"
              >
                {copiedKey === 'instagram' ? (
                  <Check className="w-4 h-4 text-[#CE0000]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
            <p className="text-[14px] leading-[1.45] text-[#595959]">
              Acompanhe lançamentos, registros da comunidade e novidades.
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-[14px] uppercase tracking-[0.06em] text-[#CE0000]">
              Parcerias & Collabs
            </span>
            <button
              type="button"
              onClick={() => {
                onSubjectChange('Parcerias & Collabs');
                onMessageChange(
                  'Olá Unity Boys! Gostaria de conversar sobre uma parceria com a marca.'
                );
              }}
              className="text-left text-[22px] md:text-[24px] leading-tight uppercase text-black hover:text-[#A00000] transition-colors cursor-pointer"
            >
              Construa Com a Gente
            </button>
            <p className="text-[14px] leading-[1.45] text-[#595959]">
              Projetos criativos, eventos e colaborações.
            </p>
          </div>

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
              Enviar direto no WhatsApp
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
                E-mail (opcional)
              </span>
              <input
                type="email"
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
                placeholder="(85) 90000-0000"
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

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-black text-white px-8 py-4 text-[15px] leading-none uppercase tracking-[0.06em] hover:bg-[#1E9E52] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E9E52]"
              >
                <span>Enviar no WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>

              {confirmation?.whatsappUrl && (
                <a
                  href={confirmation.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  role="status"
                  className="inline-flex items-center gap-2 text-[14px] uppercase tracking-[0.06em] text-[#15803D] hover:text-black underline underline-offset-4 transition-colors"
                >
                  <span>Abrir conversa agora ({confirmation.referenceId})</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
