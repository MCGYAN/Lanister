'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRecaptcha } from '@/hooks/useRecaptcha';
import { supabase } from '@/lib/supabase';

const COUNTRIES = [
  'Ghana',
  'Nigeria',
  'Kenya',
  'South Africa',
  'Côte d’Ivoire',
  'Tanzania',
  'Uganda',
  'Senegal',
  'Cameroon',
  'Other',
];

const initialForm = {
  name: '',
  phone: '',
  email: '',
  productName: '',
  description: '',
  quantity: '',
  destination: 'Ghana',
  details: '',
};

export default function SourcingRequestForm({
  idPrefix = 'sourcing',
  showIntro = true,
}: {
  idPrefix?: string;
  showIntro?: boolean;
}) {
  const { getToken } = useRecaptcha();
  const [formData, setFormData] = useState(initialForm);
  const [file, setFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitError, setSubmitError] = useState('');
  const [followUpNote, setFollowUpNote] = useState('');

  const fieldId = (key: string) => `${idPrefix}-${key}`;

  const update = (key: keyof typeof initialForm, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setSubmitError('');
    setFollowUpNote('');

    const isHuman = await getToken('contact');
    if (!isHuman) {
      setSubmitStatus('error');
      setSubmitError('Security verification failed. Please try again.');
      setIsSubmitting(false);
      return;
    }

    const imageNote = file
      ? `Reference image: ${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB). Please send this photo on WhatsApp or email if it did not attach.`
      : 'Reference image: none';

    const message = [
      `Product: ${formData.productName}`,
      `Description: ${formData.description}`,
      `Quantity: ${formData.quantity}`,
      `Destination: ${formData.destination}`,
      `Phone / WhatsApp: ${formData.phone}`,
      `Email: ${formData.email || 'Not provided'}`,
      imageNote,
      `Additional details: ${formData.details || 'None'}`,
    ].join('\n');

    try {
      await supabase.from('contact_submissions').insert({
        name: formData.name,
        email: formData.email || null,
        phone: formData.phone,
        subject: `Sourcing request: ${formData.productName}`,
        message,
      });

      const notifRes = await fetch('/api/notifications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'contact',
          payload: {
            name: formData.name,
            email: formData.email || undefined,
            phone: formData.phone,
            subject: `Sourcing request: ${formData.productName}`,
            message,
          },
        }),
      });
      const notifData = await notifRes.json().catch(() => ({}));

      if (!notifRes.ok) {
        const emailMissing = String(notifData.error || '').toLowerCase().includes('email is not configured');
        if (!emailMissing && notifRes.status < 500) {
          setSubmitError(notifData.error || `Request failed (${notifRes.status})`);
          setSubmitStatus('error');
          setIsSubmitting(false);
          return;
        }
        setFollowUpNote(
          'If you do not hear from us soon, please also send the same details through Contact or WhatsApp.',
        );
      }

      setSubmitStatus('success');
      setFormData(initialForm);
      setFile(null);
    } catch (error) {
      setSubmitStatus('error');
      setSubmitError(error instanceof Error ? error.message : 'Failed to send your request.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitStatus === 'success') {
    return (
      <div className="text-center">
        <div className="flex h-10 w-10 items-center justify-center text-2xl text-brand-accent">
          <i className="ri-checkbox-circle-line" aria-hidden />
        </div>
        <h3 className="font-heading mt-4 text-2xl font-bold text-brand-primary">
          We received your sourcing request
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
          Thank you. We will review what you need and get back to you with the next step.
        </p>
        {followUpNote ? (
          <p className="mt-3 text-sm leading-relaxed text-slate-500">{followUpNote}</p>
        ) : null}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/shop"
            className="inline-flex min-h-11 items-center justify-center rounded-sm bg-brand-accent px-5 text-[12px] font-semibold uppercase tracking-[0.08em] text-brand-primary"
          >
            Explore Products
          </Link>
          <button
            type="button"
            onClick={() => setSubmitStatus('idle')}
            className="inline-flex min-h-11 items-center justify-center rounded-sm border border-brand-primary bg-transparent px-5 text-[12px] font-semibold uppercase tracking-[0.08em] text-brand-primary"
          >
            Send another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      {showIntro ? (
        <>
          <h3 className="font-heading text-2xl font-bold text-brand-primary">Tell us what you need</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Share as much as you can. A photo helps if you have one. Email is optional if we can
            reach you on phone or WhatsApp.
          </p>
        </>
      ) : null}

      <form onSubmit={handleSubmit} className={`${showIntro ? 'mt-6' : ''} space-y-5`}>
        <Field label="Your name" htmlFor={fieldId('name')} required>
          <input
            id={fieldId('name')}
            required
            value={formData.name}
            onChange={(e) => update('name', e.target.value)}
            className="store-input"
            autoComplete="name"
          />
        </Field>

        <Field label="Phone or WhatsApp number" htmlFor={fieldId('phone')} required>
          <input
            id={fieldId('phone')}
            required
            type="tel"
            value={formData.phone}
            onChange={(e) => update('phone', e.target.value)}
            className="store-input"
            autoComplete="tel"
          />
        </Field>

        <Field label="Email, if available" htmlFor={fieldId('email')}>
          <input
            id={fieldId('email')}
            type="email"
            value={formData.email}
            onChange={(e) => update('email', e.target.value)}
            className="store-input"
            autoComplete="email"
          />
        </Field>

        <Field label="Product name" htmlFor={fieldId('productName')} required>
          <input
            id={fieldId('productName')}
            required
            value={formData.productName}
            onChange={(e) => update('productName', e.target.value)}
            className="store-input"
          />
        </Field>

        <Field label="Product description" htmlFor={fieldId('description')} required>
          <textarea
            id={fieldId('description')}
            required
            rows={4}
            value={formData.description}
            onChange={(e) => update('description', e.target.value)}
            className="store-input min-h-[7rem]"
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Quantity required" htmlFor={fieldId('quantity')} required>
            <input
              id={fieldId('quantity')}
              required
              value={formData.quantity}
              onChange={(e) => update('quantity', e.target.value)}
              className="store-input"
            />
          </Field>
          <Field label="Destination country" htmlFor={fieldId('destination')} required>
            <select
              id={fieldId('destination')}
              required
              value={formData.destination}
              onChange={(e) => update('destination', e.target.value)}
              className="store-input"
            >
              {COUNTRIES.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field label="Reference image, if available" htmlFor={fieldId('image')}>
          <input
            id={fieldId('image')}
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-sm file:border-0 file:bg-brand-ice file:px-3 file:py-2 file:text-sm file:font-semibold file:text-brand-primary"
          />
        </Field>

        <Field label="Additional details" htmlFor={fieldId('details')}>
          <textarea
            id={fieldId('details')}
            rows={3}
            value={formData.details}
            onChange={(e) => update('details', e.target.value)}
            className="store-input min-h-[5.5rem]"
          />
        </Field>

        {submitStatus === 'error' ? (
          <p className="border border-red-200 bg-white px-4 py-3 text-sm text-red-700">
            {submitError || 'Something went wrong. Please try again.'}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-12 w-full items-center justify-center rounded-sm bg-brand-accent px-6 text-[12px] font-semibold uppercase tracking-[0.08em] text-brand-primary disabled:opacity-70"
        >
          {isSubmitting ? 'Sending your request…' : 'Send My Sourcing Request'}
        </button>
      </form>
    </>
  );
}

function Field({
  label,
  htmlFor,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium text-brand-primary">
        {label}
        {required ? ' *' : ''}
      </label>
      {children}
    </div>
  );
}
