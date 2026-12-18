import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, Calendar } from 'lucide-react';
import { HERO_DESKTOP_REF_ART, HERO_MOBILE_REF_ART } from '../data/initialData';
import { CrisBronzeHeroLogo } from './BrandMark';

interface HeroSectionProps {
  customLogoUrl?: string;
}

export const HeroSection: React.FC<HeroSectionProps> = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.hero-logo-entrance', {
          y: 12,
          opacity: 0,
          duration: 0.9,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });

        gsap.from('.hero-editorial-reveal', {
          y: 14,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          delay: 0.1,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative w-full text-white overflow-hidden"
      style={{ backgroundColor: '#1E0806' }}
    >
      {/* =====================================================================
          MOBILE EDITORIAL CAMPAIGN HERO (< 1024px)
          Continuous warm amber-bronze photograph filling the hero seamlessly,
          transparent floating Cris Bronze logo in the open upper-right space
          (no dark panel behind it), and clean editorial typography + refined
          CTAs resting over a soft, transparent bottom gradient (no solid band).
         ===================================================================== */}
      <div
        className="relative lg:hidden w-full min-h-[100svh] flex flex-col justify-end overflow-hidden pt-16 pb-24"
        style={{
          background:
            'radial-gradient(ellipse 95% 60% at 24% 24%, #6E3315 0%, #42170C 42%, #240A07 78%, #160405 100%)',
        }}
      >
        {/* Continuous Reference Photograph — Natural Aspect Ratio, Seamless Feathering (No Boxes or Strips) */}
        <div className="pointer-events-none absolute top-0 inset-x-0 overflow-hidden" aria-hidden="true">
          <div className="relative w-full aspect-[941/1080] max-h-[68svh]">
            <svg
              viewBox="0 0 941 1080"
              preserveAspectRatio="xMidYMin slice"
              className="w-full h-full block"
            >
              <defs>
                {/* Soft organic edge feather matching the warm amber backdrop */}
                <filter id="mCamFeather" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="24" />
                </filter>

                {/* Silky vertical melt into the warm espresso-bronze background below */}
                <linearGradient id="mCamBottomFade" x1="0%" y1="68%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="white" stopOpacity="1" />
                  <stop offset="46%" stopColor="white" stopOpacity="0.62" />
                  <stop offset="82%" stopColor="white" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="white" stopOpacity="0" />
                </linearGradient>

                <mask id="mCamModelMask">
                  <rect width="941" height="1080" fill="black" />
                  {/* Seamless feathered contour preserving full face, raised arm, palm backlight, bikini & hip
                      while dissolving the baked-in right logo zone smoothly into the matching warm amber tone */}
                  <path
                    d="M-40,-40 L981,-40 L981,185 C760,185 520,192 468,248 C432,288 418,380 420,485 C422,575 438,645 488,678 C580,692 780,692 981,692 L981,1080 L-40,1080 Z"
                    fill="white"
                    filter="url(#mCamFeather)"
                  />
                  {/* Soft transparent melt into warm ambient shadow (no solid band) */}
                  <rect
                    x="0"
                    y="690"
                    width="941"
                    height="390"
                    fill="url(#mCamBottomFade)"
                    style={{ mixBlendMode: 'multiply' }}
                  />
                </mask>
              </defs>

              <g mask="url(#mCamModelMask)">
                <image
                  href={HERO_MOBILE_REF_ART}
                  x="0"
                  y="0"
                  width="941"
                  height="1672"
                  preserveAspectRatio="xMidYMin slice"
                />
              </g>
            </svg>

            {/* Very gentle warm light shimmer gliding across model every 3s */}
            <div className="hero-golden-sheen pointer-events-none absolute inset-y-0 left-0 w-[30%] opacity-50" />

            {/* Transparent Floating Brand Mark — Aligned Cleanly Beside Model's Raised Arm */}
            <div className="hero-logo-entrance absolute right-[3%] sm:right-[5%] top-[23%] sm:top-[22%] w-[48.5%] max-w-[238px] sm:max-w-[295px] z-20 pointer-events-none">
              <CrisBronzeHeroLogo className="w-full h-auto hero-logo-shadow" />
            </div>
          </div>
        </div>

        {/* Subtle transparent lower veil purely for editorial contrast */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%]"
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(to top, rgba(18, 5, 5, 0.78) 0%, rgba(22, 6, 5, 0.36) 52%, rgba(24, 7, 6, 0) 100%)',
          }}
        />

        {/* Editorial Content Integrated Naturally Below the Model's Silhouette */}
        <div className="relative z-20 w-full px-6 sm:px-10 pt-[92%] sm:pt-[76%] flex flex-col items-center text-center">
          <h1
            className="hero-editorial-reveal hero-headline-shadow font-display font-medium text-[#FCF8F3] leading-[1.06] tracking-[-0.01em] max-w-[340px] sm:max-w-[440px]"
            style={{
              fontSize: 'clamp(2rem, 8.6vw, 2.9rem)',
              textWrap: 'balance',
            }}
          >
            Bronzeamento e autocuidado com{' '}
            <em className="italic hero-gold-italic font-normal">leveza e sofisticação</em>.
          </h1>

          <div
            className="hero-editorial-reveal my-4 w-28 h-[1px]"
            aria-hidden="true"
            style={{
              background:
                'linear-gradient(90deg, rgba(215,168,86,0) 0%, rgba(232,190,112,0.85) 50%, rgba(215,168,86,0) 100%)',
            }}
          />

          <p className="hero-editorial-reveal text-[14px] sm:text-[15.5px] text-[#F5EFE8]/90 leading-[1.55] max-w-[320px] sm:max-w-[390px] mb-6 drop-shadow-[0_1px_10px_rgba(14,3,3,0.65)]">
            Uma experiência exclusiva para realçar sua beleza e valorizar o brilho natural da sua
            pele.
          </p>

          <div className="hero-editorial-reveal w-full max-w-[295px] sm:max-w-[330px] flex flex-col items-stretch gap-3">
            <a
              href="#agendamento"
              className="hero-cta-primary inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[50px] rounded-full text-white text-[12px] sm:text-[13px] font-semibold tracking-[0.14em] uppercase active:scale-[0.99] transition-all duration-200 whitespace-nowrap"
            >
              <Calendar className="w-[17px] h-[17px] text-[#EBC273] shrink-0" />
              <span>Agendar Horário</span>
            </a>

            <a
              href="#experiencias"
              className="hero-cta-secondary inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[50px] rounded-full text-[#FBF6F0] text-[11.5px] sm:text-[12.5px] font-medium tracking-[0.12em] uppercase active:scale-[0.99] transition-all duration-200 whitespace-nowrap"
            >
              <span>Conhecer Experiências</span>
              <ArrowRight className="w-[16px] h-[16px] text-[#EBC273] shrink-0" />
            </a>
          </div>
        </div>
      </div>

      {/* =====================================================================
          DESKTOP EDITORIAL CAMPAIGN HERO (>= 1024px)
          Full-bleed continuous warm amber-bronze photography with seamless
          organic horizontal feathering (no hard vertical split, no dark panel
          behind the logo, no heavy bottom burgundy band). Brand identity,
          headline, hairline divider, description & refined actions share one
          balanced editorial column on the right.
         ===================================================================== */}
      <div
        className="hidden lg:flex relative w-full min-h-[100svh] flex-col justify-center pt-[72px] overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse 68% 92% at 24% 44%, #6D3214 0%, #46190C 38%, #260B07 72%, #180506 100%)',
        }}
      >
        {/* Full-Bleed Continuous Photography Layer */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <svg
            viewBox="0 0 1672 941"
            preserveAspectRatio="xMinYMid slice"
            className="w-full h-full block"
          >
            <defs>
              <filter id="dCamFeather" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="32" />
              </filter>
              {/* Long silky horizontal melt strictly before baked-in logo (x>=913) and title (x>=881) */}
              <linearGradient id="dCamFadeRight" x1="43%" y1="0%" x2="52.2%" y2="0%">
                <stop offset="0%" stopColor="white" stopOpacity="1" />
                <stop offset="50%" stopColor="white" stopOpacity="0.72" />
                <stop offset="84%" stopColor="white" stopOpacity="0.18" />
                <stop offset="100%" stopColor="white" stopOpacity="0" />
              </linearGradient>
              <mask id="dCamModelMask">
                <rect width="1672" height="941" fill="black" />
                <path
                  d="M-40,-40 L842,-40 C852,95 846,195 824,295 C808,370 798,455 796,525 C794,590 806,685 838,790 C854,845 868,900 882,981 L-40,981 Z"
                  fill="white"
                  filter="url(#dCamFeather)"
                />
                <rect
                  x="0"
                  y="0"
                  width="1672"
                  height="941"
                  fill="url(#dCamFadeRight)"
                  style={{ mixBlendMode: 'multiply' }}
                />
              </mask>
            </defs>

            <g mask="url(#dCamModelMask)">
              <image
                href={HERO_DESKTOP_REF_ART}
                x="0"
                y="0"
                width="1672"
                height="941"
                preserveAspectRatio="xMinYMid slice"
              />
            </g>
          </svg>

          {/* Subtle ambient golden sheen gliding softly across the model */}
          <div className="hero-golden-sheen pointer-events-none absolute inset-y-0 left-0 w-[26%] opacity-55" />

          {/* Whisper-light right/bottom transparent veil solely for typographic legibility */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(20, 5, 5, 0) 0%, rgba(20, 5, 5, 0) 44%, rgba(22, 6, 6, 0.24) 68%, rgba(20, 5, 5, 0.42) 100%)',
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-40"
            style={{
              background:
                'linear-gradient(to top, rgba(16, 4, 5, 0.42) 0%, rgba(16, 4, 5, 0) 100%)',
            }}
          />
        </div>

        {/* Balanced Right Editorial Column — Transparent Floating Brand Identity & Typography */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-12 xl:px-16 py-12 flex items-center justify-end">
          <div className="w-[48%] xl:w-[46%] flex flex-col items-center text-center">
            <div className="hero-logo-entrance w-full max-w-[430px] xl:max-w-[465px] mb-5">
              <CrisBronzeHeroLogo className="w-full h-auto hero-logo-shadow" />
            </div>

            <h1
              className="hero-editorial-reveal hero-headline-shadow font-display font-medium text-[#FCF8F3] leading-[1.06] tracking-[-0.01em] mb-4 max-w-[500px]"
              style={{
                fontSize: 'clamp(2.15rem, 3.2vw, 3.1rem)',
                textWrap: 'balance',
              }}
            >
              Bronzeamento e autocuidado com{' '}
              <em className="italic hero-gold-italic font-normal pr-0.5">leveza</em> e{' '}
              <em className="italic hero-gold-italic font-normal">sofisticação</em>.
            </h1>

            <div
              className="hero-editorial-reveal mb-5 w-32 h-[1px]"
              aria-hidden="true"
              style={{
                background:
                  'linear-gradient(90deg, rgba(215,168,86,0) 0%, rgba(232,190,112,0.85) 50%, rgba(215,168,86,0) 100%)',
              }}
            />

            <p className="hero-editorial-reveal text-[15.5px] xl:text-[16.5px] text-[#F5EFE8]/90 leading-[1.6] max-w-md mb-8 drop-shadow-[0_1px_10px_rgba(14,3,3,0.55)]">
              Uma experiência exclusiva para realçar sua beleza e valorizar o brilho natural da sua
              pele.
            </p>

            <div className="hero-editorial-reveal w-full max-w-[330px] flex flex-col items-stretch gap-3.5">
              <a
                href="#agendamento"
                className="hero-cta-primary inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[52px] rounded-full text-white text-[12.5px] font-semibold tracking-[0.14em] uppercase transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <Calendar className="w-[17px] h-[17px] text-[#EBC273] shrink-0" />
                <span>Agendar Horário</span>
              </a>

              <a
                href="#experiencias"
                className="hero-cta-secondary inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[52px] rounded-full text-[#FBF6F0] text-[12.5px] font-medium tracking-[0.13em] uppercase transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <span>Conhecer Experiências</span>
                <ArrowRight className="w-[17px] h-[17px] text-[#EBC273] shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
