import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { EXPERIENCE_IMAGE, SERVICES } from '../data/initialData';
import { SafeImage } from './BrandMark';

gsap.registerPlugin(ScrollTrigger);

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.exp2-card', {
          y: 20,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="experiencias"
      ref={sectionRef}
      className="py-16 sm:py-24 bg-[#F5F0E9] text-[#2B1A1C]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Clean Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <span className="block text-xs tracking-[0.2em] uppercase text-[#C58A32] font-semibold mb-2.5">
              Experiências
            </span>
            <h2
              className="font-display text-[#650817] font-medium leading-[1.08]"
              style={{
                fontSize: 'clamp(2rem, 3.4vw, 3rem)',
                textWrap: 'balance',
              }}
            >
              Cuidado personalizado em um ambiente reservado
            </h2>
          </div>

          <p className="text-sm sm:text-[15px] text-[#6C5D57] max-w-md leading-relaxed">
            Cada atendimento respeita o seu tempo e as características da sua pele, com acolhimento
            e orientações claras antes e depois da sessão.
          </p>
        </div>

        {/* 3 Independent Rounded Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="exp2-card group flex flex-col justify-between bg-white rounded-[24px] border border-[#E9DED0] overflow-hidden shadow-[0_12px_36px_-22px_rgba(43,26,28,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C58A32]/55"
            >
              <div>
                <div className="p-3 pb-0">
                  <div className="aspect-[4/3] rounded-[18px] overflow-hidden bg-[#F5F0E9]">
                    <SafeImage
                      src={service.imageUrl}
                      alt={service.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      fallbackTitle={service.name}
                    />
                  </div>
                </div>

                <div className="p-6 sm:p-7">
                  <span className="block text-[11px] uppercase tracking-[0.16em] text-[#C58A32] font-semibold mb-2">
                    {service.code} · {service.subtitle.split('·')[0].trim()}
                  </span>

                  <h3 className="font-display text-2xl sm:text-[1.75rem] font-semibold text-[#650817] leading-snug mb-3">
                    {service.name}
                  </h3>

                  <p className="text-sm text-[#6C5D57] leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectService(service.name)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-full bg-[#F5F0E9] text-[#650817] text-xs font-semibold tracking-[0.08em] uppercase border border-[#E9DED0] hover:bg-[#650817] hover:text-white hover:border-[#650817] transition-colors duration-200 whitespace-nowrap"
                >
                  <span>Solicitar atendimento</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Subtle Studio Space Highlight Row */}
        <div className="exp2-card mt-8 bg-white rounded-[24px] border border-[#E9DED0] overflow-hidden shadow-[0_10px_30px_-22px_rgba(43,26,28,0.12)] grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 p-3">
            <div className="aspect-[16/10] lg:aspect-[16/11] rounded-[18px] overflow-hidden bg-[#F5F0E9]">
              <SafeImage
                src={EXPERIENCE_IMAGE}
                alt="Espaço interno Cris Bronze em tons champagne, areia e bordô"
                className="w-full h-full object-cover"
                fallbackTitle="Nosso Espaço"
              />
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-9 lg:px-10">
            <span className="block text-[11px] uppercase tracking-[0.18em] text-[#C58A32] font-semibold mb-2">
              Atmosfera Urbana
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#650817] mb-3 leading-snug">
              Um espaço pensado para privacidade, conforto e bem-estar
            </h3>
            <p className="text-sm sm:text-[15px] text-[#6C5D57] leading-relaxed max-w-2xl mb-5">
              Ambiente climatizado no bairro Santo Antônio, em São Caetano do Sul, com atendimento
              individual e horário exclusivo para cada cliente.
            </p>
            <div className="flex items-start gap-2.5 text-xs text-[#6C5D57] pt-4 border-t border-[#F5F0E9]">
              <ShieldCheck className="w-4 h-4 text-[#650817] shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                Não divulgamos nem comercializamos bronzeamento artificial por radiação UV. Sem
                alegações médicas ou promessas de resultados não comprovadas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
