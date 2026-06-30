'use client';

import { useState } from 'react';
import { Send, Mail, MapPin, Terminal } from 'lucide-react';

const GithubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.945C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.978-1.607zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
  </svg>
);

const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

// WhatsApp number in international format (no '+' or leading '0').
// Replace with your WhatsApp number, e.g. '62812xxxxxxx'
const WHATSAPP_NUMBER = '6285397074845';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Compose a pre-filled WhatsApp message from the form fields
    const text =
      `Hi Faras! 👋\n\n` +
      `*Name:* ${form.name}\n` +
      `*Email:* ${form.email}\n\n` +
      `*Message:*\n${form.message}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');

    setSent(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 3000);
  };

  const socials = [
    { icon: <GithubIcon />, label: 'GitHub', href: 'https://github.com/greendayiezx' },
    { icon: <LinkedinIcon />, label: 'LinkedIn', href: 'https://www.linkedin.com/in/faras-perdana-subianto-putra/' },
    { icon: <InstagramIcon />, label: 'Instagram', href: 'https://www.instagram.com/farasputraaa/' },
    { icon: <WhatsAppIcon />, label: 'WhatsApp', href: `https://wa.me/${WHATSAPP_NUMBER}` },
  ];

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-red-950/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-12">
          <span className="text-red-500 font-mono text-lg font-bold tracking-widest neon-text">&gt; CONTACT</span>
          <div className="flex-1 h-px bg-gradient-to-r from-[#8b0000]/60 to-transparent" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left */}
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Get In <span className="text-red-600 neon-text">Touch</span>
              </h2>
              <p className="text-gray-500 text-sm font-mono mt-2">
                // Open for opportunities, collaborations, and freelance projects
              </p>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed font-mono">
              Have an interesting project or want to collaborate? Feel free to
              reach out — I&apos;ll get back to you within 24 hours.
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail size={14} className="text-red-700" />
                <span className="text-gray-400 text-sm font-mono">putrafaras455@gmail.com</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={14} className="text-red-700" />
                <span className="text-gray-400 text-sm font-mono">Indonesia</span>
              </div>
              <div className="flex items-center gap-3">
                <Terminal size={14} className="text-red-700" />
                <span className="text-gray-400 text-sm font-mono">Available for Remote Work</span>
              </div>
            </div>

            <div>
              <div className="text-gray-600 text-xs font-mono uppercase tracking-widest mb-3">
                SOCIAL
              </div>
              <div className="flex gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex items-center justify-center w-10 h-10 border border-[#8b0000]/30 hover:border-red-700 text-gray-500 hover:text-red-500 bg-[#0d0d0d] rounded-sm transition-all duration-200 hover:bg-[#8b0000]/10 neon-border-hover"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-[#0d0d0d] border border-[#8b0000]/30 rounded-sm p-6 neon-border">
            <div className="flex items-center gap-2 mb-5 pb-3 border-b border-[#8b0000]/20">
              <Terminal size={14} className="text-red-700" />
              <span className="text-xs font-mono text-red-600 tracking-widest uppercase">
                message send
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                { id: 'name', label: 'NAME', placeholder: 'Your Name', type: 'text' },
                { id: 'email', label: 'EMAIL', placeholder: 'your@email.com', type: 'email' },
              ].map((field) => (
                <div key={field.id}>
                  <label className="block text-xs font-mono text-gray-600 uppercase tracking-widest mb-1.5">
                    <span className="text-red-800">&gt;</span> {field.label}
                  </label>
                  <input
                    type={field.type}
                    required
                    placeholder={field.placeholder}
                    value={form[field.id as 'name' | 'email']}
                    onChange={(e) => setForm({ ...form, [field.id]: e.target.value })}
                    className="w-full bg-[#0a0a0a] border border-[#8b0000]/25 focus:border-red-700 text-gray-300 text-sm font-mono px-3 py-2.5 rounded-sm outline-none transition-colors placeholder:text-gray-700"
                  />
                </div>
              ))}

              <div>
                <label className="block text-xs font-mono text-gray-600 uppercase tracking-widest mb-1.5">
                  <span className="text-red-800">&gt;</span> MESSAGE
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell me about your project..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-[#0a0a0a] border border-[#8b0000]/25 focus:border-red-700 text-gray-300 text-sm font-mono px-3 py-2.5 rounded-sm outline-none transition-colors placeholder:text-gray-700 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-[#8b0000] hover:bg-red-700 text-white text-xs font-mono uppercase tracking-widest py-3 rounded-sm transition-all duration-200 neon-border"
              >
                {sent ? (
                  <span className="text-green-400">✓ MESSAGE SENT</span>
                ) : (
                  <>
                    <Send size={13} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
