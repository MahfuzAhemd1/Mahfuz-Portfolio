'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { FaLinkedin, FaGithub, FaWhatsapp } from 'react-icons/fa6';
import { useCursor } from '../shared/providers';
import confetti from 'canvas-confetti';

export default function Contact() {
  const { setCursorType } = useCursor();
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    if (!accessKey || accessKey === 'your_access_key_here') {
      console.error('Web3Forms Access Key is not configured. Please set NEXT_PUBLIC_WEB3FORMS_KEY in your .env.local file.');
      alert('Contact form email routing is not configured yet. To activate email delivery, please go to https://web3forms.com/, request a free access key for mahfuzahmednirob1@gmail.com, and add it to your .env.local file as NEXT_PUBLIC_WEB3FORMS_KEY.');
      setIsSubmitting(false);
      return;
    }

    try {
      // Submit directly to Web3Forms API to route emails to your inbox
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formState.name,
          email: formState.email,
          subject: formState.subject,
          message: formState.message,
          from_name: 'Mahfuz Portfolio Inquiries',
        }),
      });

      const result = await response.json();

      if (result.success) {
        setIsSubmitted(true);
        // Trigger celebratory premium confetti on successful conversion!
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#3b82f6', '#60a5fa', '#38bdf8', '#ffffff']
        });
      } else {
        console.error('Form submission failed:', result.message);
        alert('Form submission failed. Please try again or email directly.');
      }
    } catch (err) {
      console.error('Error submitting form:', err);
      alert('An error occurred. Please email directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full py-20 md:py-32 bg-[#030611]/40 overflow-hidden"
    >
      {/* Aurora glow accent */}
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 md:mb-24 text-left">
          <span className="text-xs font-mono tracking-[0.3em] text-primary uppercase block mb-2">
            [ 07. / CONVERSIONS ]
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-white font-heading">
            Get In <span className="text-slate-400">Touch</span>.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Side: Info & Abstract Map */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-[9px] font-mono tracking-widest text-green-400">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                <span>AVAILABLE FOR ENGAGEMENTS</span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold tracking-tight text-white">
                Let's discuss scaling your next digital asset.
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                Have an e-commerce platform that needs conversion engineering, or a paid ads campaign that needs data-driven optimization? Drop a message and let's structure a growth strategy.
              </p>
            </div>

            {/* Quick Contact Coordinates */}
            <div className="space-y-4 font-mono text-xs">
              <a
                href="mailto:mahfuzahmednirob1@gmail.com"
                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-950/40 border border-white/5 hover:border-primary/20 hover:bg-slate-900/40 transition-all duration-300 group"
              >
                <div className="p-2.5 rounded-xl bg-slate-900 border border-white/5 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <Mail size={16} />
                </div>
                <div className="text-left space-y-0.5">
                  <span className="text-[9px] text-slate-500 uppercase">Direct Email</span>
                  <p className="text-slate-200 group-hover:text-white transition-colors duration-300">mahfuzahmednirob1@gmail.com</p>
                </div>
              </a>

              <a
                href="https://wa.me/8801791645999?text=Hi%20Mahfuz,%20I'd%20like%20to%20discuss%20a%20project!"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-950/40 border border-white/5 hover:border-[#25D366]/20 hover:bg-slate-900/40 transition-all duration-300 group"
              >
                <div className="p-2.5 rounded-xl bg-slate-900 border border-white/5 text-primary group-hover:bg-[#25D366] group-hover:text-white transition-colors duration-300">
                  <FaWhatsapp size={16} />
                </div>
                <div className="text-left space-y-0.5">
                  <span className="text-[9px] text-slate-500 uppercase">WhatsApp Chat</span>
                  <p className="text-slate-200 group-hover:text-white transition-colors duration-300">+880 1791 645999</p>
                </div>
              </a>
            </div>

            {/* Abstract Dhaka SVG Vector Map */}
            <div className="relative h-[200px] w-full rounded-3xl border border-white/5 bg-slate-950/40 overflow-hidden flex items-center justify-center p-4">
              {/* Dhaka Dot Grid Map */}
              <svg 
                className="w-full h-full text-slate-800/30" 
                viewBox="0 0 400 200" 
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Simulated Grid of coordinates */}
                <g opacity="0.3">
                  {[...Array(20)].map((_, r) => 
                    [...Array(40)].map((_, c) => (
                      <circle key={`${r}-${c}`} cx={c * 10 + 5} cy={r * 10 + 5} r="1" />
                    ))
                  )}
                </g>
                {/* Abstract vector boundaries */}
                <path 
                  d="M50 80 Q100 50 150 90 T250 80 T350 120" 
                  fill="none" 
                  stroke="rgba(255,255,255,0.02)" 
                  strokeWidth="2" 
                />
                <path 
                  d="M100 120 Q180 160 220 110 T320 150" 
                  fill="none" 
                  stroke="rgba(255,255,255,0.02)" 
                  strokeWidth="1.5" 
                />
                
                {/* Dhaka Marker Coordinate */}
                <g transform="translate(210, 115)">
                  {/* Outer breathing ring */}
                  <circle cx="0" cy="0" r="10" className="text-primary/25 fill-current animate-ping" />
                  {/* Solid inner dot */}
                  <circle cx="0" cy="0" r="4" className="text-primary fill-current shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                </g>
              </svg>

              {/* Floating Map Tag */}
              <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-lg bg-slate-950/90 border border-white/5 flex items-center gap-1.5">
                <MapPin size={10} className="text-primary" />
                <span className="text-[8px] font-mono tracking-widest text-slate-400">DHAKA, BANGLADESH</span>
              </div>
            </div>
          </div>

          {/* Right Side: Form Block */}
          <div className="lg:col-span-7">
            {isSubmitted ? (
              <div 
                className="p-8 md:p-12 rounded-[2.5rem] glass-card border border-white/5 text-center flex flex-col justify-center items-center h-[450px] space-y-4 animate-fade-in"
              >
                <div className="p-4 rounded-full bg-green-500/15 border border-green-500/20 text-green-400 mb-2">
                  <CheckCircle2 size={36} className="animate-bounce" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white font-heading">
                  Message Transmitted!
                </h3>
                <p className="text-xs text-slate-400 max-w-sm leading-relaxed font-light">
                  Thank you for reaching out. I have received your coordinates and will establish communications within 24 hours.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-4 text-[10px] font-mono tracking-widest text-primary hover:text-white transition-colors duration-300"
                >
                  [ TRANSMIT ANOTHER MESSAGE ]
                </button>
              </div>
            ) : (
              <form 
                onSubmit={handleSubmit}
                className="p-8 md:p-10 rounded-[2.5rem] glass-card border border-white/5 text-left space-y-5 shadow-2xl"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name Input */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-mono tracking-widest text-slate-500 uppercase font-bold">YOUR NAME</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formState.name}
                      onChange={handleInputChange}
                      placeholder="e.g. John Doe"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/50 border border-white/5 focus:border-primary focus:bg-slate-950 transition-all duration-300 text-xs text-slate-100 placeholder-slate-600 outline-none required:border-red-500/0"
                    />
                  </div>
                  {/* Email Input */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-mono tracking-widest text-slate-500 uppercase font-bold">YOUR EMAIL</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formState.email}
                      onChange={handleInputChange}
                      placeholder="e.g. john@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/50 border border-white/5 focus:border-primary focus:bg-slate-950 transition-all duration-300 text-xs text-slate-100 placeholder-slate-600 outline-none"
                    />
                  </div>
                </div>

                {/* Subject Input */}
                <div className="space-y-1.5">
                  <label className="text-[9px] font-mono tracking-widest text-slate-500 uppercase font-bold">SUBJECT</label>
                  <input
                    type="text"
                    name="subject"
                    required
                    value={formState.subject}
                    onChange={handleInputChange}
                    placeholder="e.g. Scaling checkout conversion"
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/50 border border-white/5 focus:border-primary focus:bg-slate-950 transition-all duration-300 text-xs text-slate-100 placeholder-slate-600 outline-none"
                  />
                </div>

                {/* Message Input */}
                <div className="space-y-1.5">
                  <label className="text-[9px] font-mono tracking-widest text-slate-500 uppercase font-bold">MESSAGE</label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={formState.message}
                    onChange={handleInputChange}
                    placeholder="Describe your project, timeline, and targets..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/50 border border-white/5 focus:border-primary focus:bg-slate-950 transition-all duration-300 text-xs text-slate-100 placeholder-slate-600 outline-none resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="liquid-btn w-full flex items-center justify-center gap-2.5 py-4 rounded-xl bg-primary text-white text-xs font-mono tracking-widest uppercase transition-all duration-300 shadow-[0_4px_20px_rgba(59,130,246,0.25)] hover:bg-primary/95 disabled:opacity-50 cursor-pointer"
                  onMouseEnter={() => setCursorType('project-view')}
                  onMouseLeave={() => setCursorType('default')}
                >
                  {isSubmitting ? (
                    <span>TRANSMITTING...</span>
                  ) : (
                    <>
                      <span>Transmit Message</span>
                      <Send size={12} className="text-accent animate-pulse" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
          
        </div>
      </div>
    </section>
  );
}
