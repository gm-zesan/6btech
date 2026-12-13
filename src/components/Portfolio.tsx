import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLinkIcon } from './icons';

interface ProjectItem {
  image: string;
  title: string;
  description: string;
  tags: string[];
  link?: string;
}

const Portfolio: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);

  const projects: ProjectItem[] = [
    {
      image: 'https://i.imgur.com/acO491Z.jpeg',
      title: 'Annastaeen Foundation Org.',
      description:
        'The project included creating a clean and modern UI design, developing the website from scratch, integrating responsive layouts, and optimizing for performance and SEO. Key features was donation functionality to highlight the foundation’s goals and activities.',
      tags: ['Wordpress', 'Elementor Pro'],
      link: 'https://annastaeenfoundation.org/',
    },
    {
      image: 'https://i.imgur.com/FeFlIv3.jpeg',
      title: 'Network Setup & Web Development',
      description:
        'We successfully designed, installed, and configured a comprehensive network infrastructure utilizing MikroTik Routers and TP-Link Mesh Wi-Fi for seamless connectivity across the entire school campus.',
      tags: ['MikroTik', 'CCNA', 'Networking'],
      link: 'https://brightonacademyedu.com/',
    },
    {
      image: 'https://i.imgur.com/x5qMr8l.jpeg',
      title: 'E-Commerce Website',
      description:
        'Our team designed and developed a modern, responsive, and user-friendly E-commerce website for Sailas Ltd using WordPress. From layout design to SEO optimization, every detail was crafted to reflect their brand’s professionalism and excellence.',
      tags: ['Wordpress', 'WPbakery', 'Elementor Pro'],
      link: 'https://luxe.sailasltd.com/',
    },
    {
      image:
        'https://www.upwork.com/att/download/portfolio/persons/uid/1331432264900694016/profile/projects/files/ca99f6e7-f6e6-47ca-98e8-9a67102a39e6',
      title: 'Presentation for an Executive Coach based',
      description:
        'Created a presentation for an Executive Coach based on the provided text, organized by slide number. The design followed the color scheme and overall style of the reference presentation.',
      tags: ['Presentation', 'Slide', 'PPT'],
    },
    {
      image: 'https://i.imgur.com/72ZxSQg.jpeg',
      title: 'Facebook Business Managment',
      description:
        'In 2024, 6B Tech partnered with Bloom & Blush Xclusive to take their online presence to the next level.Today, they are a highly successful online seller in their domain, reaching more customers than ever before. ',
      tags: ['Facebook', 'Ads', 'SMM'],
      link: 'https://www.facebook.com/bloomblushxclusive',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('[data-stack-card]');
      cards.forEach((card, i) => {
        if (i < cards.length - 1) {
          gsap.to(card, {
            scale: 0.92,
            opacity: 0.2,
            ease: 'none',
            scrollTrigger: {
              trigger: cards[i + 1],
              start: 'top 85%',
              end: 'top 96px',
              scrub: true,
            },
          });
        }
      });

      gsap.utils.toArray<HTMLElement>('[data-opacity-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0.15, y: 16 },
          {
            opacity: 1,
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              end: 'top 45%',
              scrub: 0.4,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="portfolio" className="bg-[#060A12] text-white py-24 md:py-32 border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div data-reveal className="grid md:grid-cols-12 gap-8 pb-12 border-b border-white/15 items-end">
          <div className="md:col-span-7">
            <p className="text-xs uppercase tracking-[0.22em] text-[#04A6E7] mb-3 tabular-nums font-medium">
              03 / Portfolio
            </p>
            <h2 className="text-4xl md:text-[56px] font-semibold tracking-[-0.03em] leading-[1.06]">
              Our Recent Work
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="text-base md:text-lg text-white/65 leading-relaxed">
              Here are a few projects we're proud of.
            </p>
          </div>
        </div>

        {/* Stacking Project Screens on Scroll */}
        <div className="mt-14 space-y-12 md:space-y-16 pb-16">
          {projects.map((project, index) => (
            <article
              key={index}
              data-stack-card
              style={{ top: '96px', zIndex: index + 1 }}
              className="sticky bg-[#0B1120] border border-white/15 p-6 md:p-10 lg:p-12 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center shadow-[0_-24px_60px_rgba(0,0,0,0.85)] origin-top"
            >
              <div className="lg:col-span-6">
                <div className="overflow-hidden border border-white/15 bg-[#060A12]">
                  {project.link ? (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="block group">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-[260px] sm:h-[360px] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </a>
                  ) : (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-[260px] sm:h-[360px] object-cover"
                    />
                  )}
                </div>
              </div>

              <div data-opacity-reveal className="lg:col-span-6">
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-medium tracking-[0.18em] text-[#04A6E7] tabular-nums">
                    {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] uppercase tracking-[0.08em] text-white/70 border border-white/15 px-3 py-1"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="text-2xl md:text-4xl font-semibold tracking-[-0.025em] text-white mb-4">
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#04A6E7] transition-colors duration-200"
                    >
                      {project.title}
                    </a>
                  ) : (
                    project.title
                  )}
                </h3>

                <p className="text-sm md:text-base text-white/75 leading-relaxed mb-8 max-w-xl">
                  {project.description}
                </p>

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 h-[42px] px-6 rounded-full border border-[#04A6E7] text-sm font-medium text-white hover:bg-[#04A6E7] transition-colors duration-200"
                  >
                    <span>View Project</span>
                    <ExternalLinkIcon className="h-4 w-4" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
