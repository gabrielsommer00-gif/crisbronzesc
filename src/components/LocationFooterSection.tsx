import React from 'react';
import { Calendar, ExternalLink, MapPin, MessageCircle, Phone, Settings } from 'lucide-react';
import { buildWhatsAppLink, BUSINESS_INFO } from '../data/initialData';
import { BrandMark } from './BrandMark';

interface LocationFooterSectionProps {
  customLogoUrl?: string;
  onOpenAdmin: () => void;
}

export const LocationFooterSection: React.FC<LocationFooterSectionProps> = ({
  customLogoUrl,
  onOpenAdmin,
}) => {
  return (
    <>
      {/* SEÇÃO 07 — LOCALIZAÇÃO E CONTATO */}
      <section
        id="localizacao"
        className="py-16 sm:py-24 bg-white text-[#2B1A1C] border-t border-[#E9DED0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Address & Direct Channels Card */}
            <div className="lg:col-span-7 bg-[#F5F0E9] rounded-[28px] border border-[#E9DED0] p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <span className="block text-xs tracking-[0.2em] uppercase text-[#C58A32] font-semibold mb-2.5">
                  Localização e Contato
                </span>
                <h2
                  className="font-display text-[#650817] font-medium leading-[1.08] mb-5"
                  style={{
                    fontSize: 'clamp(2rem, 3.2vw, 2.85rem)',
                    textWrap: 'balance',
                  }}
                >
                  Esperamos você em São Caetano do Sul
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 mt-6 border-t border-[#E9DED0]">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-white border border-[#E9DED0] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-[#C58A32]" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-[#650817]">Endereço</p>
                      <address className="not-italic text-sm text-[#6C5D57] mt-1 leading-relaxed">
                        {BUSINESS_INFO.street}
                        <br />
                        {BUSINESS_INFO.neighborhood} · {BUSINESS_INFO.cityState}
                        <br />
                        CEP {BUSINESS_INFO.cep}
                      </address>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-white border border-[#E9DED0] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-[#C58A32]" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-[#650817]">WhatsApp</p>
                      <p className="text-sm text-[#6C5D57] mt-1 tabular-nums">
                        {BUSINESS_INFO.whatsappDisplay}
                      </p>
                      <p className="text-xs text-[#6C5D57] mt-1">
                        Atendimento com hora marcada
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href={buildWhatsAppLink(
                    'Olá! Conheci a Cris Bronze pelo site e gostaria de informações sobre os serviços.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[46px] bg-[#650817] text-white text-xs font-semibold tracking-[0.1em] uppercase rounded-full hover:bg-[#46040F] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#DFAF63]" />
                  <span>Falar no WhatsApp</span>
                </a>

                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[46px] border border-[#E9DED0] bg-white text-[#650817] text-xs font-semibold tracking-[0.1em] uppercase rounded-full hover:border-[#C58A32] transition-colors whitespace-nowrap"
                >
                  <MapPin className="w-4 h-4 text-[#C58A32]" />
                  <span>Abrir no Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                </a>
              </div>
            </div>

            {/* Compact Institutional Burgundy Accent Card */}
            <div className="lg:col-span-5 bg-[#650817] text-white rounded-[28px] p-7 sm:p-10 flex flex-col justify-between shadow-[0_18px_40px_-24px_rgba(101,8,23,0.4)]">
              <div>
                <span className="text-[11px] tracking-[0.2em] uppercase text-[#DFAF63] font-semibold">
                  Seu Momento
                </span>
                <h3 className="font-display text-3xl sm:text-[2.15rem] text-white font-medium mt-3 mb-4 leading-tight">
                  Pronta para viver a experiência Cris Bronze?
                </h3>
                <p className="text-sm text-[#F5F0E9]/85 leading-relaxed">
                  Estamos no bairro Santo Antônio, com ambiente reservado e pronto para receber você
                  com cuidado individual.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/15">
                <a
                  href="#agendamento"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] bg-white text-[#650817] text-xs font-semibold tracking-[0.1em] uppercase rounded-full hover:bg-[#F5F0E9] transition-colors whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4 text-[#C58A32]" />
                  <span>Agendar Horário</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Light Footer */}
      <footer className="bg-[#F5F0E9] text-[#2B1A1C] border-t border-[#E9DED0] pb-20 sm:pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#E9DED0]">
            <div>
              <BrandMark variant="dark" customLogoUrl={customLogoUrl} size="md" />
              <p className="text-xs text-[#6C5D57] mt-2.5 max-w-md leading-relaxed">
                {BUSINESS_INFO.fullAddress} · WhatsApp {BUSINESS_INFO.whatsappDisplay}
              </p>
            </div>

            <nav
              aria-label="Links do rodapé"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#6C5D57]"
            >
              <a href="#experiencias" className="hover:text-[#650817] transition-colors">
                Experiências
              </a>
              <a href="#combos" className="hover:text-[#650817] transition-colors">
                Combos
              </a>
              <a href="#boutique" className="hover:text-[#650817] transition-colors">
                Boutique
              </a>
              <a href="#galeria" className="hover:text-[#650817] transition-colors">
                Galeria
              </a>
              <a href="#agendamento" className="hover:text-[#650817] transition-colors">
                Agendamento
              </a>
            </nav>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6C5D57]">
            <p>
              © {new Date().getFullYear()} Cris Bronze. Todos os direitos reservados.
            </p>

            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#650817] hover:text-[#C58A32] transition-colors min-h-[40px] whitespace-nowrap shrink-0"
            >
              <Settings className="w-3.5 h-3.5 text-[#C58A32]" />
              <span>Painel Administrativo</span>
            </button>
          </div>
        </div>
      </footer>
    </>
  );
};
