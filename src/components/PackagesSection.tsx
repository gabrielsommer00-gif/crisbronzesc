import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Info } from 'lucide-react';
import { formatBRL } from '../data/initialData';
import { PackageItem } from '../types/crisBronze';

gsap.registerPlugin(ScrollTrigger);

interface PackagesSectionProps {
  packages: PackageItem[];
  pricesConfirmed: boolean;
  onSelectPackage: (packageLabel: string) => void;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({
  packages,
  pricesConfirmed,
  onSelectPackage,
}) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.combo-card', {
          y: 18,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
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
      id="combos"
      ref={sectionRef}
      className="py-16 sm:py-24 bg-white text-[#2B1A1C] border-y border-[#E9DED0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <span className="block text-xs tracking-[0.2em] uppercase text-[#C58A32] font-semibold mb-2.5">
              Combos e Pacotes
            </span>
            <h2
              className="font-display text-[#650817] font-medium leading-[1.08]"
              style={{
                fontSize: 'clamp(2rem, 3.4vw, 3rem)',
                textWrap: 'balance',
              }}
            >
              Planos flexíveis para o seu ritmo de cuidado
            </h2>
          </div>

          <p className="text-sm sm:text-[15px] text-[#6C5D57] max-w-md leading-relaxed">
            Escolha sessões individuais ou pacotes com valor reduzido por sessão para manter o tom
            uniforme ao longo do mês.
          </p>
        </div>

        {/* Light Rounded Combo Cards — Price highlighted in Bordô, subtle Gold detail */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {packages.map((pkg) => {
            const perSession =
              pkg.sessions > 0 ? Math.round(pkg.priceCents / pkg.sessions) : pkg.priceCents;
            const isHighlighted = Boolean(pkg.highlighted);
            const labelForBooking = `${pkg.title} (${formatBRL(pkg.priceCents)})`;

            return (
              <div
                key={pkg.id}
                className={`combo-card flex flex-col justify-between p-6 sm:p-7 rounded-[24px] transition-all duration-300 hover:-translate-y-1 ${
                  isHighlighted
                    ? 'bg-[#F5F0E9] border-2 border-[#650817]/30 shadow-[0_18px_40px_-24px_rgba(101,8,23,0.22)]'
                    : 'bg-white border border-[#E9DED0] shadow-[0_10px_28px_-22px_rgba(43,26,28,0.12)] hover:border-[#C58A32]/55'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6C5D57]">
                      {pkg.sessions === 1 ? 'Avulso' : `${pkg.sessions} Sessões`}
                    </span>
                    {isHighlighted && (
                      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C58A32]">
                        Destaque
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl sm:text-[1.7rem] font-semibold text-[#2B1A1C] leading-none">
                    {pkg.title}
                  </h3>

                  <div className="w-8 h-[1.5px] bg-[#C58A32] my-4" aria-hidden="true" />

                  <div className="mb-5">
                    <div className="font-display text-[2.4rem] font-semibold text-[#650817] tabular-nums leading-none">
                      {formatBRL(pkg.priceCents)}
                    </div>
                    {pkg.sessions > 1 ? (
                      <p className="mt-2 text-xs text-[#6C5D57] tabular-nums">
                        {formatBRL(perSession)} por sessão
                      </p>
                    ) : (
                      <p className="mt-2 text-xs text-[#6C5D57]">Sessão individual</p>
                    )}
                  </div>

                  <p className="text-sm text-[#6C5D57] leading-relaxed mb-7">
                    {pkg.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackage(labelForBooking)}
                  className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-xs font-semibold tracking-[0.1em] uppercase rounded-full transition-colors duration-200 whitespace-nowrap ${
                    isHighlighted
                      ? 'bg-[#650817] text-white hover:bg-[#46040F]'
                      : 'bg-[#F5F0E9] text-[#650817] border border-[#E9DED0] hover:bg-[#650817] hover:text-white hover:border-[#650817]'
                  }`}
                >
                  <span>Solicitar pacote</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Commercial Reference Disclaimer */}
        <div className="mt-8 flex items-start sm:items-center gap-2.5 text-xs text-[#6C5D57] bg-[#F5F0E9]/80 border border-[#E9DED0] rounded-[18px] px-5 py-3.5">
          <Info className="w-4 h-4 text-[#C58A32] shrink-0 mt-0.5 sm:mt-0" />
          <p className="leading-relaxed">
            {pricesConfirmed
              ? 'Tabela comercial confirmada pela administração Cris Bronze. Sujeita à disponibilidade de agenda.'
              : 'Valores de referência iniciais sujeitos à confirmação da Cris Bronze no momento do agendamento. Editáveis pelo Painel Administrativo.'}
          </p>
        </div>
      </div>
    </section>
  );
};
