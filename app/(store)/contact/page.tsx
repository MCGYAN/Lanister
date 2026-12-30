"use client";

import { useState, useEffect } from 'react';
import { useCMS } from '@/context/CMSContext';
import { supabase } from '@/lib/supabase';
import PageHero from '@/components/PageHero';
import { usePageTitle } from '@/hooks/usePageTitle';
import { useRecaptcha } from '@/hooks/useRecaptcha';
import {
  buildWhatsAppHref,
  CONTACT_PHONES,
  isPlaceholderContact,
  resolveContactEmail,
  resolveContactWhatsApp,
} from '@/lib/store-config';

export default function ContactPage() {
  usePageTitle('Contact Us');
  const { getSetting } = useCMS();
  const [pageContent, setPageContent] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitError, setSubmitError] = useState<string>('');
  const { getToken, verifying } = useRecaptcha();

  useEffect(() => {
    async function fetchContactContent() {
      const { data } = await supabase
        .from('cms_content')
        .select('*')
        .eq('section', 'contact')
        .eq('block_key', 'main')
        .single();

      if (data) {
        setPageContent(data);
      }
    }
    fetchContactContent();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setSubmitError('');

    // reCAPTCHA verification
    const isHuman = await getToken('contact');
    if (!isHuman) {
      setSubmitStatus('error');
      setSubmitError('Security verification failed. Please try again.');
      setIsSubmitting(false);
      return;
    }

    try {
      // Store in Supabase
      const { error } = await supabase
        .from('contact_submissions')
        .insert({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message,
        });

      if (error) {
        // Table might not exist, still show success
        console.log('Note: contact_submissions table may not exist');
      }

      // Send Contact Notification (await so we can show email errors)
      const notifRes = await fetch('/api/notifications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'contact',
          payload: formData
        })
      });
      const notifData = await notifRes.json().catch(() => ({}));
      if (!notifRes.ok) {
        setSubmitError(notifData.error || `Request failed (${notifRes.status})`);
        setSubmitStatus('error');
        setIsSubmitting(false);
        return;
      }

      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
      setSubmitError(error instanceof Error ? error.message : 'Failed to send message.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Contact details: show only published values. Placeholder defaults stay hidden.
  const resolvedEmail = resolveContactEmail(getSetting('contact_email'));
  const contactEmail = isPlaceholderContact(resolvedEmail) ? '' : resolvedEmail;
  const resolvedWhatsapp = resolveContactWhatsApp(getSetting('contact_whatsapp'));
  const contactWhatsapp = isPlaceholderContact(resolvedWhatsapp) ? '' : resolvedWhatsapp;
  const rawAddress = getSetting('contact_address') || '';
  const primaryAddressLine = isPlaceholderContact(rawAddress) ? '' : rawAddress;
  const secondaryAddressLine = getSetting('contact_address_secondary') || '';
  const socialFacebook = getSetting('social_facebook') || '';
  const socialInstagram = getSetting('social_instagram') || '';
  const socialTikTok = getSetting('social_tiktok') || '';

  const heroTitle = pageContent?.title || 'Talk to us';
  const heroSubtitle = pageContent?.subtitle || 'Ask about a product, a sourcing request, or an order.';
  const heroContent = pageContent?.content || 'We are here to help. Use the form, email, or WhatsApp.';

  const waLink = buildWhatsAppHref(contactWhatsapp);
  const extraWhatsappNumbers = CONTACT_PHONES.filter(
    (phone) => phone.replace(/\D/g, '') !== contactWhatsapp.replace(/\D/g, ''),
  );

  const addressParts = [primaryAddressLine, secondaryAddressLine].filter(Boolean);
  const locationDescription = addressParts.length ? addressParts.join(' • ') : '';

  const contactMethods = [
    ...(contactWhatsapp && waLink
      ? [
          {
            icon: 'ri-whatsapp-line',
            title: 'WhatsApp',
            value: contactWhatsapp,
            link: waLink,
            description: 'Chat with us now',
          },
        ]
      : []),
    ...extraWhatsappNumbers.map((phone) => ({
      icon: 'ri-whatsapp-line',
      title: 'WhatsApp',
      value: phone,
      link: buildWhatsAppHref(phone),
      description: 'Chat with us now',
    })),
    ...(contactEmail
      ? [
          {
            icon: 'ri-mail-line',
            title: 'Email',
            value: contactEmail,
            link: `mailto:${contactEmail}`,
            description: 'Send us a message',
          },
        ]
      : []),
    ...(locationDescription
      ? [
          {
            icon: 'ri-map-pin-line',
            title: 'Location',
            value: locationDescription,
            link: '/contact',
            description: 'Where we operate',
          },
        ]
      : []),
    ...(socialFacebook
      ? [
          {
            icon: 'ri-facebook-circle-line',
            title: 'Facebook',
            value: '@thelanister_official',
            link: socialFacebook,
            description: 'Follow for news',
          },
        ]
      : []),
    ...(socialInstagram
      ? [
          {
            icon: 'ri-instagram-line',
            title: 'Instagram',
            value: '@thelanister_official',
            link: socialInstagram,
            description: 'Photos and updates',
          },
        ]
      : []),
    ...(socialTikTok
      ? [
          {
            icon: 'ri-tiktok-line',
            title: 'TikTok',
            value: '@thelanister_official',
            link: socialTikTok,
            description: 'Short videos',
          },
        ]
      : []),
  ];

  const faqs = [
    {
      question: 'How do I request a product?',
      answer: 'Open Request a Product, share what you need, and we will help you explore sourcing options.'
    },
    {
      question: 'How long does shipping take?',
      answer: 'It depends on the product and how it ships. Ask us before you pay if you want a clearer time.'
    },
    {
      question: 'How do I pay?',
      answer: 'If your order uses a bill, it shows the payment details. Pay with those details, then tap that you paid so we can keep going.'
    }
  ];

  return (
    <div className="store-page">
      <PageHero
        size="large"
        title="Contact us now"
        subtitle="Let’s help you source smarter from China. Call, WhatsApp, or email Lanister & Co."
      />

        <div className="store-container store-section">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {contactMethods.map((method, index) => (
            <a
              key={index}
              href={method.link}
              target={method.link.startsWith('http') ? '_blank' : undefined}
              rel={method.link.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="border-t border-[#E4D3B4] pt-5 transition-colors hover:border-brand-accent"
            >
              <i className={`${method.icon} text-xl text-brand-accent`}></i>
              <h3 className="mt-4 font-heading font-semibold text-brand-primary mb-2">{method.title}</h3>
              <p className="text-brand-primary font-medium mb-1">{method.value}</p>
              <p className="text-sm text-gray-500">{method.description}</p>
            </a>
          ))}
        </div>


        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Send a message</h2>
            <p className="text-gray-600 mb-8">
              Tell us what you need. We will get back to you with the next step.
            </p>

            <form id="contactForm" onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="store-input"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="store-input"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="store-input"
                  placeholder="+1 555 000 0000"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="store-input"
                  placeholder="Order inquiry, product question, etc."
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  maxLength={500}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="store-input resize-none"
                  placeholder="Tell us how we can help you..."
                ></textarea>
                <p className="text-xs text-gray-500 mt-1">{formData.message.length}/500 characters</p>
              </div>

              {submitStatus === 'success' && (
                <div className="border border-[#E4D3B4] bg-white text-brand-primary px-4 py-3">
                  <i className="ri-check-line mr-2"></i>
                  Message sent. We will get back to you with the next step.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="border border-red-200 bg-white text-red-700 px-4 py-3">
                  <i className="ri-error-warning-line mr-2"></i>
                  {submitError || 'Failed to send message. Please try again or contact us directly.'}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting || verifying}
                className="w-full bg-brand-primary text-[#F3E5CA] py-4 rounded-sm text-[12px] font-semibold uppercase tracking-[0.08em] hover:bg-brand-accent hover:text-brand-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
              >
                {isSubmitting || verifying ? (verifying ? 'Verifying...' : 'Sending...') : 'Send Message'}
              </button>
            </form>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Quick answers</h2>
            <p className="text-gray-600 mb-8">
              Common questions before you reach out
            </p>

            <div className="space-y-4 mb-12">
              {faqs.map((faq, index) => (
                <details key={index} className="border-t border-[#E4D3B4] overflow-hidden">
                  <summary className="py-4 font-medium text-gray-900 cursor-pointer">
                    {faq.question}
                  </summary>
                  <div className="pb-4 text-gray-600 leading-relaxed">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>

            <div className="border-t border-[#E4D3B4] pt-8">
              <h3 className="mb-3 font-heading text-2xl font-semibold text-brand-primary">Need help now?</h3>
              <p className="mb-6 leading-relaxed text-slate-600">
                {waLink
                  ? 'Send a message, or chat with us on WhatsApp if that is easier.'
                  : 'Send a message or request a product. We will help you take the next step.'}
              </p>
              {waLink ? (
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-sm border border-brand-primary px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-brand-primary transition-colors hover:border-brand-accent hover:text-brand-accent"
                >
                  <i className="ri-whatsapp-line text-xl"></i>
                  Chat on WhatsApp
                </a>
              ) : (
                <a
                  href="/request-sourcing"
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-sm bg-brand-accent px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-brand-primary"
                >
                  Request a Product
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
