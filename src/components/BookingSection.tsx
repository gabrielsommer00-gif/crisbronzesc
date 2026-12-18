import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Clock, MessageCircle } from 'lucide-react';
import { buildWhatsAppLink, formatBRL, SERVICES, TIME_SLOTS } from '../data/initialData';
import { BookingRequest, PackageItem } from '../types/crisBronze';

interface BookingSectionProps {
  packages: PackageItem[];
  preselectedOption: string;
  onAddBookingRequest: (request: BookingRequest) => void;
}

function formatPhoneBR(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  packages,
  preselectedOption,
  onAddBookingRequest,
}) => {
  const serviceAndPackageOptions = [
    ...SERVICES.map((s) => s.name),
    ...packages.map((p) => `${p.title} (${formatBRL(p.priceCents)})`),
  ];

  const todayISO = new Date().toISOString().split('T')[0];

  const [serviceOrPackage, setServiceOrPackage] = useState(
    preselectedOption || serviceAndPackageOptions[0]
  );
  const [date, setDate] = useState('');
  const [time, setTime] = useState(TIME_SLOTS[0]);
  const [clientName, setClientName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedRequest, setSubmittedRequest] = useState<BookingRequest | null>(null);

  useEffect(() => {
    if (preselectedOption) {
      setServiceOrPackage(preselectedOption);
      setSubmittedRequest(null);
    }
  }, [preselectedOption]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const cleanName = clientName.trim();
    const phoneDigits = phone.replace(/\D/g, '');

    if (cleanName.length < 2) {
      setErrorMessage('Por favor, informe seu nome completo.');
      return;
    }
    if (phoneDigits.length < 10) {
      setErrorMessage('Informe um telefone/WhatsApp válido com DDD.');
      return;
    }
    if (!date) {
      setErrorMessage('Selecione a data desejada para verificarmos a agenda.');
      return;
    }

    const newRequest: BookingRequest = {
      id: `req-${Date.now()}`,
      serviceOrPackage,
      date,
      time,
      clientName: cleanName,
      phone,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
      status: 'Aguardando confirmação',
    };

    onAddBookingRequest(newRequest);
    setSubmittedRequest(newRequest);
  };

  const formattedDateBR = submittedRequest?.date
    ? new Date(`${submittedRequest.date}T12:00:00`).toLocaleDateString('pt-BR')
    : '';

  const whatsappMessage = submittedRequest
    ? [
        'Olá, Cris Bronze! Gostaria de solicitar um agendamento (sujeito à disponibilidade):',
        `• Serviço/Pacote: ${submittedRequest.serviceOrPackage}`,
        `• Data desejada: ${formattedDateBR}`,
        `• Horário desejado: ${submittedRequest.time}`,
        `• Nome: ${submittedRequest.clientName}`,
        `• Telefone: ${submittedRequest.phone}`,
        submittedRequest.notes ? `• Observações: ${submittedRequest.notes}` : null,
      ]
        .filter(Boolean)
        .join('\n')
    : '';

  return (
    <section
      id="agendamento"
      className="py-16 sm:py-24 bg-[#F5F0E9] text-[#2B1A1C]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 lg:pt-4">
            <span className="block text-xs tracking-[0.2em] uppercase text-[#C58A32] font-semibold mb-2.5">
              Agendamento
            </span>
            <h2
              className="font-display text-[#650817] font-medium leading-[1.08] mb-5"
              style={{
                fontSize: 'clamp(2rem, 3.4vw, 3rem)',
                textWrap: 'balance',
              }}
            >
              Reserve seu horário com atendimento exclusivo
            </h2>

            <p className="text-sm sm:text-[15px] text-[#6C5D57] leading-relaxed mb-8 max-w-md">
              Escolha o procedimento ou combo, indique sua preferência de data e horário e envie a
              solicitação pelo WhatsApp oficial da Cris Bronze.
            </p>

            <div className="space-y-4">
              <div className="bg-white rounded-[20px] border border-[#E9DED0] p-5 flex items-start gap-3.5">
                <Calendar className="w-4 h-4 text-[#C58A32] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-sm text-[#650817]">
                    Confirmação real pela equipe
                  </p>
                  <p className="text-[#6C5D57] text-xs sm:text-sm mt-1 leading-relaxed">
                    Não simulamos disponibilidade. Validamos sua agenda no WhatsApp antes de
                    confirmar o horário.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-[20px] border border-[#E9DED0] p-5 flex items-start gap-3.5">
                <Clock className="w-4 h-4 text-[#C58A32] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-sm text-[#650817]">
                    Atendimento sem esperas
                  </p>
                  <p className="text-[#6C5D57] text-xs sm:text-sm mt-1 leading-relaxed">
                    Sessões realizadas exclusivamente com hora marcada para maior tranquilidade.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Container */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-[28px] border border-[#E9DED0] p-6 sm:p-10 shadow-[0_16px_44px_-26px_rgba(43,26,28,0.14)]">
              {submittedRequest ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-3 pb-5 border-b border-[#F5F0E9]">
                    <CheckCircle2 className="w-6 h-6 text-[#C58A32] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#650817]">
                        Solicitação pronta para envio
                      </h3>
                      <p className="text-sm text-[#6C5D57] mt-1">
                        Seu horário ainda aguarda confirmação real de disponibilidade. Clique abaixo
                        para enviar pelo WhatsApp oficial.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm bg-[#F5F0E9] rounded-[18px] p-5">
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[#6C5D57]">
                        Serviço / Pacote
                      </dt>
                      <dd className="font-semibold text-[#2B1A1C] mt-1">
                        {submittedRequest.serviceOrPackage}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[#6C5D57]">
                        Data e Horário Pretendidos
                      </dt>
                      <dd className="font-semibold text-[#2B1A1C] mt-1 tabular-nums">
                        {formattedDateBR} às {submittedRequest.time}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[#6C5D57]">Cliente</dt>
                      <dd className="font-semibold text-[#2B1A1C] mt-1">
                        {submittedRequest.clientName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[#6C5D57]">Telefone</dt>
                      <dd className="font-semibold text-[#2B1A1C] mt-1 tabular-nums">
                        {submittedRequest.phone}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={buildWhatsAppLink(whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] bg-[#650817] text-white text-xs font-semibold tracking-[0.1em] uppercase rounded-full hover:bg-[#46040F] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#DFAF63]" />
                      <span>Enviar no WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRequest(null)}
                      className="px-6 py-3.5 min-h-[48px] border border-[#E9DED0] bg-[#F5F0E9] text-[#650817] text-xs font-semibold tracking-[0.1em] uppercase rounded-full hover:border-[#C58A32] hover:bg-white transition-colors"
                    >
                      Nova solicitação
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#650817] mb-2"
                    >
                      Serviço ou Pacote desejado
                    </label>
                    <select
                      id="booking-service"
                      value={serviceOrPackage}
                      onChange={(e) => setServiceOrPackage(e.target.value)}
                      className="w-full min-h-[48px] px-4 py-2.5 bg-[#F5F0E9]/65 border border-[#E9DED0] text-sm text-[#2B1A1C] rounded-[14px] focus:border-[#C58A32] focus:bg-white focus:outline-none transition-colors"
                    >
                      {serviceAndPackageOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#650817] mb-2"
                      >
                        Data desejada
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        min={todayISO}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                        className="w-full min-h-[48px] px-4 py-2.5 bg-[#F5F0E9]/65 border border-[#E9DED0] text-sm text-[#2B1A1C] rounded-[14px] focus:border-[#C58A32] focus:bg-white focus:outline-none tabular-nums transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-time"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#650817] mb-2"
                      >
                        Horário de preferência
                      </label>
                      <select
                        id="booking-time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full min-h-[48px] px-4 py-2.5 bg-[#F5F0E9]/65 border border-[#E9DED0] text-sm text-[#2B1A1C] rounded-[14px] focus:border-[#C58A32] focus:bg-white focus:outline-none tabular-nums transition-colors"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#650817] mb-2"
                      >
                        Seu nome
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        placeholder="Nome completo"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        required
                        className="w-full min-h-[48px] px-4 py-2.5 bg-[#F5F0E9]/65 border border-[#E9DED0] text-sm text-[#2B1A1C] rounded-[14px] focus:border-[#C58A32] focus:bg-white focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#650817] mb-2"
                      >
                        Telefone / WhatsApp
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        placeholder="(11) 99999-9999"
                        value={phone}
                        onChange={(e) => setPhone(formatPhoneBR(e.target.value))}
                        required
                        className="w-full min-h-[48px] px-4 py-2.5 bg-[#F5F0E9]/65 border border-[#E9DED0] text-sm text-[#2B1A1C] rounded-[14px] focus:border-[#C58A32] focus:bg-white focus:outline-none tabular-nums transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#650817] mb-2"
                    >
                      Observações (opcional)
                    </label>
                    <input
                      id="booking-notes"
                      type="text"
                      placeholder="Ex.: primeira visita, dúvidas sobre preparo ou boutique"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full min-h-[48px] px-4 py-2.5 bg-[#F5F0E9]/65 border border-[#E9DED0] text-sm text-[#2B1A1C] rounded-[14px] focus:border-[#C58A32] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>

                  {errorMessage && (
                    <p
                      role="alert"
                      className="text-xs sm:text-sm text-[#650817] bg-[#650817]/8 border border-[#650817]/20 rounded-[14px] px-4 py-3"
                    >
                      {errorMessage}
                    </p>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 min-h-[50px] bg-[#650817] text-white text-xs sm:text-sm font-semibold tracking-[0.1em] uppercase rounded-full hover:bg-[#46040F] transition-colors duration-200 shadow-[0_10px_24px_-12px_rgba(101,8,23,0.45)]"
                    >
                      <MessageCircle className="w-4 h-4 text-[#DFAF63]" />
                      <span>Solicitar horário pelo WhatsApp</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
