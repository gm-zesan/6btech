import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface TestimonialItem {
  quote: string;
  name: string;
  company: string;
}

const Testimonials: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  const testimonials: TestimonialItem[] = [
    {
      quote: 'Excellent collaborator, always reliable, proactive, and delivers high-quality work',
      name: 'Luis Vinatier',
      company: 'Manager, SDM Online',
    },
    {
      quote:
        'The level of professionalism and technical expertise at 6B Tech is unmatched. They truly understand our vision and know how to bring it to life.',
      name: 'Yannick Mbandi',
      company: 'Founder, Startup Solutions',
    },
    {
      quote:
        'We truly appreciate their support and dedication. Highly recommended for anyone looking for reliable web development and IT services!',
      name: 'Saila',
      company: 'CEO, Sailas LTD',
    },
    {
      quote: 'Excellent work and communication.',
      name: 'Angela- Donna',
      company: 'CEO, Beauty On Demand',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (trackRef.current) {
        tweenRef.current = gsap.to(trackRef.current, {
          xPercent: -50,
          repeat: -1,
          duration: 32,
          ease: 'none',
        });
      }
    });

    return () => ctx.revert();
  }, []);

  const items = [...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="bg-[#fbfbfb] text-[#111111] py-24 md:py-32 border-t border-[#e2e2e2] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div data-reveal className="grid md:grid-cols-12 gap-8 pb-12 border-b border-[#e2e2e2] items-end">
          <div className="md:col-span-7">
            <p className="text-xs uppercase tracking-[0.2em] text-[#04A6E7] mb-3 tabular-nums font-medium">
              04 / Testimonials
            </p>
            <h2 className="text-4xl md:text-[56px] font-semibold tracking-[-0.03em] leading-[1.06]">
              What Our Clients Say
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="text-base md:text-lg text-[#555555] leading-relaxed">
              We are proud to have earned the trust of our amazing clients.
            </p>
          </div>
        </div>
      </div>

      {/* Horizontal Scrolling Track */}
      <div
        className="mt-14 relative w-full overflow-hidden"
        onMouseEnter={() => tweenRef.current?.pause()}
        onMouseLeave={() => tweenRef.current?.resume()}
      >
        <div ref={trackRef} className="flex w-max">
          {items.map((testimonial, index) => {
            const displayIndex = (index % testimonials.length) + 1;
            return (
              <div
                key={index}
                className="w-[340px] sm:w-[440px] md:w-[500px] shrink-0 p-8 md:p-10 border-t border-b border-r border-[#e2e2e2] bg-[#ffffff] flex flex-col justify-between transition-colors duration-300 hover:bg-[#f4f7fa]"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-medium tracking-[0.15em] text-[#04A6E7] tabular-nums">
                      {String(displayIndex).padStart(2, '0')}
                    </span>
                    <span className="text-3xl leading-none font-serif text-[#04A6E7]/30">“</span>
                  </div>
                  <p className="text-lg md:text-xl text-[#111111] leading-relaxed font-normal">
                    "{testimonial.quote}"
                  </p>
                </div>
                <div className="mt-8 pt-5 border-t border-[#e2e2e2]">
                  <p className="font-semibold text-[#111111]">{testimonial.name}</p>
                  <p className="text-sm text-[#04A6E7] mt-0.5 font-medium">{testimonial.company}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
