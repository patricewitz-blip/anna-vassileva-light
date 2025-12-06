'use client';

import { useState, FormEvent } from 'react';

export function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email && agreed) {
      console.log('Newsletter subscription:', { email, agreed });
      setSubmitted(true);
      setTimeout(() => {
        setEmail('');
        setAgreed(false);
        setSubmitted(false);
      }, 3000);
    }
  };

  if (submitted) {
    return (
      <div className="max-w-md p-8 bg-av-muted-bg rounded-lg text-center animate-fade-in-up">
        <p className="font-serif text-2xl mb-2">Thank you!</p>
        <p className="text-av-text/70">You've been added to Words & Wonders.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md">
      <div className="mb-4">
        <label htmlFor="newsletter-email" className="block text-sm font-medium mb-2">
          Email
        </label>
        <input
          type="email"
          id="newsletter-email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full px-4 py-3 border border-av-border rounded focus:outline-none focus:border-av-accent transition-colors"
          placeholder="your@email.com"
        />
      </div>

      <div className="mb-6">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            required
            className="mt-1 w-4 h-4 accent-av-accent"
          />
          <span className="text-sm text-av-text/70">
            I agree to receive the Words & Wonders newsletter and accept the privacy policy.
          </span>
        </label>
      </div>

      <button
        type="submit"
        className="w-full bg-av-accent text-white font-nav text-sm uppercase tracking-wider py-3 px-6 rounded hover:bg-av-accent/90 transition-colors"
      >
        Subscribe to Words & Wonders
      </button>
    </form>
  );
}

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Reader',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log('Contact form submission:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: 'Reader', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (submitted) {
    return (
      <div className="max-w-2xl p-8 bg-av-muted-bg rounded-lg text-center animate-fade-in-up">
        <p className="font-serif text-2xl mb-2">Thank you!</p>
        <p className="text-av-text/70">Your message has been sent.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-2">
            Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-av-border rounded focus:outline-none focus:border-av-accent transition-colors"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-2">
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-av-border rounded focus:outline-none focus:border-av-accent transition-colors"
          />
        </div>
      </div>

      <div className="mb-6">
        <label htmlFor="subject" className="block text-sm font-medium mb-2">
          Subject
        </label>
        <select
          id="subject"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-av-border rounded focus:outline-none focus:border-av-accent transition-colors bg-white"
        >
          <option value="Press">Press</option>
          <option value="Reader">Reader</option>
          <option value="Collaboration">Collaboration</option>
        </select>
      </div>

      <div className="mb-6">
        <label htmlFor="message" className="block text-sm font-medium mb-2">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={6}
          className="w-full px-4 py-3 border border-av-border rounded focus:outline-none focus:border-av-accent transition-colors resize-none"
        />
      </div>

      <button
        type="submit"
        className="bg-av-accent text-white font-nav text-sm uppercase tracking-wider py-3 px-8 rounded hover:bg-av-accent/90 transition-colors"
      >
        Send message
      </button>
    </form>
  );
}
