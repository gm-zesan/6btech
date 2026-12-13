import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  WebDevIcon,
  MobileAppIcon,
  UiUxIcon,
  CloudIcon,
  VideoEditingIcon,
  SeoIcon,
  SmmIcon,
  NetworkingIcon,
} from './icons';

const Services: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(min-width: 1024px)', () => {
        if (leftColRef.current && rightColRef.current) {
          ScrollTrigger.create({
            trigger: rightColRef.current,
            start: 'top 112px',
            end: () => `+=${Math.max(0, rightColRef.current!.offsetHeight - leftColRef.current!.offsetHeight)}`,
            pin: leftColRef.current,
            pinSpacing: false,
          });
        }
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  const services = [
    {
      icon: <WebDevIcon />,
      title: 'Web Development',
      description:
        'Crafting high-performance, responsive websites and web applications using the latest technologies for a seamless user experience.',
    },
    {
      icon: <MobileAppIcon />,
      title: 'Mobile App Development',
      description:
        'Building native and cross-platform mobile apps for iOS and Android that are intuitive, engaging, and tailored to your business needs.',
    },
    {
      icon: <NetworkingIcon />,
      title: 'Networking Solutions',
      description:
        'Designing and implementing robust and secure network architectures to ensure seamless connectivity and optimal performance for your business.',
    },
    {
      icon: <CloudIcon />,
      title: 'Domain & Hosting Solutions',
      description:
        'Offering reliable domain registration and fast, secure hosting solutions to ensure your website runs smoothly and stays online 24/7.',
    },
    {
      icon: <VideoEditingIcon />,
      title: 'Video Editing',
      description:
        "Producing professional, high-quality video content for marketing, social media, and corporate needs to capture your audience's attention.",
    },
    {
      icon: <SeoIcon />,
      title: 'SEO',
      description:
        'Boosting your online visibility and driving organic traffic with proven SEO strategies, keyword research, and on-page optimization.',
    },
    {
      icon: <SmmIcon />,
      title: 'Social Media Managment & Marketing',
      description:
        'Creating and managing impactful social media campaigns across all major platforms to build your brand and engage with your community.',
    },
    {
      icon: <UiUxIcon />,
      title: 'Presentation Design',
      description:
        'Creating visually stunning and impactful presentation designs that communicate your message clearly and leave a lasting impression on your audience.',
    },
  ];

  return (
    <section ref={sectionRef} id="services" className="bg-[#060A12] text-white py-24 md:py-32 border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Pinned Left Column (xql.group style) */}
          <div ref={leftColRef} data-reveal className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.22em] text-[#04A6E7] mb-4 tabular-nums font-medium">
              01 / Services
            </p>
            <h2 className="text-4xl md:text-[56px] font-semibold tracking-[-0.03em] leading-[1.05]">
              Our Services
            </h2>
            <p className="mt-5 text-base md:text-lg text-white/65 leading-relaxed max-w-md">
              We offer a wide range of services to bring your ideas to life.
            </p>

            <div className="mt-10 pt-8 border-t border-white/10 hidden lg:block">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-white/45 mb-3">
                <span>Active Capability</span>
                <span className="tabular-nums text-[#04A6E7]">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}
                </span>
              </div>
              <p className="text-xl font-medium text-white">
                {services[activeIndex].title}
              </p>
            </div>
          </div>

          {/* Interactive Right-Hand Capability Rows */}
          <div ref={rightColRef} className="lg:col-span-7 border-t border-white/10">
            {services.map((service, index) => {
              const isActive = activeIndex === index;
              return (
                <div
                  key={index}
                  data-reveal
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  className={`group cursor-pointer border-b border-white/10 py-7 md:py-8 transition-all duration-300 border-l-2 ${
                    isActive
                      ? 'border-l-[#04A6E7] bg-white/[0.03] pl-6 pr-4'
                      : 'border-l-transparent hover:bg-white/[0.02] pl-4'
                  }`}
                >
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex items-start gap-5 md:gap-7">
                      <span
                        className={`text-xs font-medium tracking-[0.15em] tabular-nums pt-1.5 transition-colors duration-300 ${
                          isActive ? 'text-[#04A6E7]' : 'text-white/40'
                        }`}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h3
                          className={`text-xl md:text-2xl font-semibold tracking-[-0.02em] transition-colors duration-300 ${
                            isActive ? 'text-white' : 'text-white/80 group-hover:text-white'
                          }`}
                        >
                          {service.title}
                        </h3>
                        <div
                          className={`grid transition-all duration-300 ease-out ${
                            isActive ? 'grid-rows-[1fr] opacity-100 mt-3' : 'grid-rows-[0fr] opacity-0'
                          }`}
                        >
                          <p className="overflow-hidden text-sm md:text-base text-white/65 leading-relaxed max-w-xl">
                            {service.description}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div
                      className={`shrink-0 transition-all duration-300 ${
                        isActive
                          ? 'text-[#04A6E7] translate-x-0 opacity-100'
                          : 'text-white/30 -translate-x-1 opacity-60 group-hover:opacity-100'
                      }`}
                    >
                      {service.icon}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
