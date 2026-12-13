import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('https://formspree.io/f/xnnozlkv', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error('Something went wrong. Please try again.');
      }
    } catch (error) {
      setStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'An unknown error occurred.');
    }
  };
  
  if (status === 'success') {
    return (
      <section id="contact" className="bg-[#000000] text-white py-24 md:py-32">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 text-center">
            <h2 className="text-4xl md:text-[56px] font-semibold tracking-[-0.03em] text-white">Thank You!</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-white/70">
                Your message has been sent successfully. We will get back to you shortly.
            </p>
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} id="contact" className="bg-[#000000] text-white py-24 md:py-32">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-12 gap-12 items-start">
          <div className="md:col-span-5">
            <p className="contact-stagger text-xs uppercase tracking-[0.2em] text-[#04A6E7] mb-4 tabular-nums font-medium">
              05 / Contact
            </p>
            <h2 className="contact-stagger text-4xl md:text-[56px] font-semibold tracking-[-0.03em] leading-[1.06]">
              Let's Build Something Together
            </h2>
            <p className="contact-stagger mt-5 text-base md:text-lg text-white/65 leading-relaxed">
              Have a project in mind? We'd love to hear about it.
            </p>
            <p className="contact-stagger mt-8 text-sm text-white/60">
              Or email us directly at{' '}
              <a href="mailto:contact@6btech.com" className="text-[#04A6E7] hover:underline">
                contact@6btech.com
              </a>
            </p>
          </div>

          <div className="md:col-span-7">
            <form onSubmit={handleSubmit} className="contact-stagger space-y-5 border border-white/15 p-8 md:p-10 bg-[#0a0a0a]">
            <div>
              <label htmlFor="name" className="sr-only">Name</label>
              <input 
                type="text" 
                name="name" 
                id="name" 
                required
                value={formData.name}
                onChange={handleChange}
                className="block w-full bg-transparent border border-white/20 rounded-[99px] py-3.5 px-6 text-white placeholder-white/40 focus:outline-none focus:border-[#dcb060] transition-colors" 
                placeholder="Your Name" 
              />
            </div>
            <div>
              <label htmlFor="email" className="sr-only">Email</label>
              <input 
                type="email" 
                name="email" 
                id="email" 
                required
                value={formData.email}
                onChange={handleChange}
                className="block w-full bg-transparent border border-white/20 rounded-[99px] py-3.5 px-6 text-white placeholder-white/40 focus:outline-none focus:border-[#dcb060] transition-colors" 
                placeholder="Your Email" 
              />
            </div>
            <div>
              <label htmlFor="message" className="sr-only">Message</label>
              <textarea 
                name="message" 
                id="message" 
                rows={4} 
                required
                value={formData.message}
                onChange={handleChange}
                className="block w-full bg-transparent border border-white/20 rounded-2xl py-4 px-6 text-white placeholder-white/40 focus:outline-none focus:border-[#dcb060] transition-colors" 
                placeholder="Your Message"
              ></textarea>
            </div>
            <div>
              <button 
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center justify-center h-[46px] px-8 rounded-full bg-[#04A6E7] text-white font-medium text-sm hover:bg-sky-500 transition-colors duration-200 disabled:bg-white/20 disabled:text-white/50 disabled:cursor-not-allowed"
              >
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>
            </div>
            {status === 'error' && (
              <p className="mt-4 text-red-400 text-sm">{errorMessage}</p>
            )}
          </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;