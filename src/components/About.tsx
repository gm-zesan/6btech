import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SplitWords: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(' ').map((word, idx) => (
      <span key={idx} className="about-word inline-block opacity-15 mr-[0.28em]">
        {word}
      </span>
    ))}
  </>
);

const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>('.about-word');
      if (words.length > 0 && sectionRef.current) {
        gsap.to(words, {
          opacity: 1,
          stagger: 0.05,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'bottom 75%',
            scrub: 0.4,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const leadText =
    'At 6B Tech, we are more than just a technology firm; we are architects of digital innovation. Our mission is to empower businesses by transforming their ideas into powerful, high-impact digital solutions.';

  const bodyText =
    'We believe in collaboration, transparency, and a relentless pursuit of excellence. Our team of passionate developers, designers, and strategists work in synergy to deliver products that not only meet but exceed expectations, ensuring your success in the ever-evolving digital landscape.';

  return (
    <section ref={sectionRef} id="about" className="bg-[#ffffff] text-[#111111] py-24 md:py-32 border-t border-[#e2e2e2]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Top Manifesto Row */}
        <div className="grid lg:grid-cols-12 gap-8 pb-14 border-b border-[#e2e2e2] items-end">
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#04A6E7] mb-4 tabular-nums font-medium">
              02 / About
            </p>
            <h2 className="text-4xl md:text-[56px] font-semibold tracking-[-0.03em] leading-[1.05]">
              About 6B Tech
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-xl md:text-2xl text-[#111111] leading-relaxed font-medium tracking-[-0.015em]">
              <SplitWords text={leadText} />
            </p>
          </div>
        </div>

        {/* Bottom Asymmetric Split */}
        <div className="grid lg:grid-cols-12 border-l border-r border-b border-[#e2e2e2]">
          <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-[#e2e2e2] overflow-hidden" data-img-reveal>
            <div data-parallax>
              <img
                src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Our Team"
                className="w-full h-[360px] md:h-[480px] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5 p-8 md:p-12 lg:p-14 flex flex-col justify-between bg-[#fbfbfb]">
            <div>
              <div className="h-[1px] w-16 bg-[#04A6E7] mb-8" />
              <p className="text-base md:text-lg text-[#444444] leading-relaxed">
                <SplitWords text={bodyText} />
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-[#e2e2e2] flex items-center gap-2">
              <a
                href="#contact"
                className="inline-flex items-center justify-center h-[44px] px-7 rounded-full bg-[#04A6E7] text-white text-sm font-medium hover:bg-sky-500 transition-colors duration-200"
              >
                Get in Touch
              </a>
              <a
                href="#contact"
                aria-label="Get in Touch"
                className="inline-flex items-center justify-center h-[44px] w-[44px] rounded-full bg-[#04A6E7] text-white text-base hover:bg-sky-500 transition-transform duration-300 hover:translate-x-1"
              >
                →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
