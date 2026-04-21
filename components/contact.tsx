'use client';

import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    inquiryDetails: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ fullName: '', email: '', inquiryDetails: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="bg-background py-20 md:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary mb-4">
            Secure Your Strategic Advantage.
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Partner with exceptional legal minds. Reach out to discuss your legal needs in absolute confidence.
          </p>
        </div>

        {submitted && (
          <div className="mb-8 p-4 bg-green-50 border border-green-200 rounded text-green-800">
            Thank you for reaching out! We&apos;ll be in touch soon.
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="fullName" className="block text-sm font-semibold text-foreground mb-2">
              Full Name
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-border rounded bg-background text-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
              placeholder="Your name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-border rounded bg-background text-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label htmlFor="inquiryDetails" className="block text-sm font-semibold text-foreground mb-2">
              Inquiry Details
            </label>
            <textarea
              id="inquiryDetails"
              name="inquiryDetails"
              value={formData.inquiryDetails}
              onChange={handleChange}
              required
              rows={5}
              className="w-full px-4 py-2 border border-border rounded bg-background text-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent resize-none"
              placeholder="Tell us about your legal needs..."
            />
          </div>

          <button
            type="submit"
            className="w-full bg-primary text-primary-foreground py-3 rounded font-semibold hover:bg-opacity-90 transition-all"
          >
            Request Counsel
          </button>
        </form>
      </div>
    </section>
  );
}
