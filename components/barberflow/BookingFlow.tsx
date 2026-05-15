
import React, { useState } from 'react';
import { AppView, BookingStep, Service, Barber } from '../../types';
import { Icons, MOCK_SERVICES, MOCK_BARBERS, TIME_SLOTS_SAT } from '../../constants';

interface Props {
  onNavigate: (v: AppView) => void;
  preselectedService?: Service | null;
}

const DAYS = ['Dom 17', 'Seg 18', 'Ter 19', 'Qua 20', 'Qui 21', 'Sex 22', 'Sáb 23'];

const StepIndicator: React.FC<{ step: number }> = ({ step }) => (
  <div className="flex items-center gap-2">
    {[1, 2, 3].map(s => (
      <React.Fragment key={s}>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
          s < step ? 'gold-bg text-[#0A0A0A]' :
          s === step ? 'border-2 border-[#D4AF37] text-[#D4AF37]' :
          'border-2 border-[#2A2A2A] text-[#3A3A3A]'
        }`}>
          {s < step ? <Icons.Check className="w-4 h-4" /> : s}
        </div>
        {s < 3 && <div className={`flex-1 h-0.5 rounded-full transition-all ${s < step ? 'bg-[#D4AF37]' : 'bg-[#1A1A1A]'}`} />}
      </React.Fragment>
    ))}
  </div>
);

export const BookingFlow: React.FC<Props> = ({ onNavigate, preselectedService }) => {
  const [booking, setBooking] = useState<BookingStep>({
    step: preselectedService ? 2 : 1,
    selectedService: preselectedService || null,
    selectedBarber: null,
    selectedDate: DAYS[5],
    selectedTime: '',
  });
  const [confirmed, setConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);

  const goBack = () => {
    if (booking.step === 1) { onNavigate(AppView.HOME); return; }
    setBooking(b => ({ ...b, step: (b.step - 1) as 1 | 2 | 3 }));
  };

  const handleConfirm = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setConfirmed(true); }, 1200);
  };

  if (confirmed) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-[#0A0A0A] px-6 text-center slide-up">
        <div className="w-24 h-24 rounded-full gold-bg flex items-center justify-center mb-6 gold-glow pulse-ring">
          <Icons.CheckCircle className="w-12 h-12 text-[#0A0A0A]" />
        </div>
        <h2 className="text-white font-display font-black text-3xl mb-2">Confirmado! 🎉</h2>
        <p className="text-[#9CA3AF] text-base mb-2">{booking.selectedService?.name} com {booking.selectedBarber?.name}</p>
        <p className="text-[#D4AF37] font-bold text-lg mb-8">{booking.selectedDate} · {booking.selectedTime}</p>
        <div className="w-full bg-[#111111] border border-[#1A1A1A] rounded-2xl p-5 mb-8 text-left space-y-3">
          <div className="flex justify-between">
            <span className="text-[#6B7280] text-sm">Serviço</span>
            <span className="text-white font-semibold text-sm">{booking.selectedService?.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#6B7280] text-sm">Barbeiro</span>
            <span className="text-white font-semibold text-sm">{booking.selectedBarber?.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#6B7280] text-sm">Duração</span>
            <span className="text-white font-semibold text-sm">{booking.selectedService?.duration} min</span>
          </div>
          <div className="h-px bg-[#1A1A1A]" />
          <div className="flex justify-between">
            <span className="text-white font-bold">Total</span>
            <span className="text-[#D4AF37] font-black text-lg">R$ {booking.selectedService?.price}</span>
          </div>
        </div>
        <div className="w-full space-y-3">
          <button onClick={() => onNavigate(AppView.QUEUE)} className="w-full py-4 rounded-2xl gold-bg font-bold text-[#0A0A0A] flex items-center justify-center gap-2">
            <Icons.MapPin className="w-5 h-5" /> Acompanhar fila
          </button>
          <button onClick={() => onNavigate(AppView.HOME)} className="w-full py-3 rounded-2xl border border-[#2A2A2A] text-[#6B7280] font-medium text-sm">
            Voltar ao início
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-[#0A0A0A] overflow-hidden">
      {/* Header */}
      <div className="px-5 pt-6 pb-4 bg-[#0A0A0A] border-b border-[#111111]">
        <div className="flex items-center gap-4 mb-5">
          <button onClick={goBack} className="w-9 h-9 rounded-xl bg-[#111111] border border-[#1A1A1A] flex items-center justify-center text-[#6B7280]">
            <Icons.ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex-1">
            <p className="text-[#6B7280] text-xs font-semibold uppercase tracking-wider">
              {booking.step === 1 ? 'Passo 1 de 3' : booking.step === 2 ? 'Passo 2 de 3' : 'Passo 3 de 3'}
            </p>
            <h1 className="text-white font-display font-bold text-lg leading-tight">
              {booking.step === 1 ? 'Escolha o serviço' : booking.step === 2 ? 'Escolha o barbeiro' : 'Escolha o horário'}
            </h1>
          </div>
        </div>
        <StepIndicator step={booking.step} />
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5">
        {/* STEP 1 — Services */}
        {booking.step === 1 && (
          <div className="space-y-3 slide-up">
            {MOCK_SERVICES.map(service => {
              const selected = booking.selectedService?.id === service.id;
              return (
                <button
                  key={service.id}
                  onClick={() => setBooking(b => ({ ...b, selectedService: service }))}
                  className={`w-full p-4 rounded-2xl border flex items-center gap-4 transition-all card-hover ${
                    selected
                      ? 'border-[#D4AF37] bg-[#D4AF37]/10'
                      : 'border-[#1A1A1A] bg-[#111111]'
                  }`}
                >
                  <span className="text-3xl flex-shrink-0">{service.emoji}</span>
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2">
                      <h3 className="text-white font-bold text-sm">{service.name}</h3>
                      {service.popular && <span className="px-2 py-0.5 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] text-[9px] font-bold uppercase">Popular</span>}
                    </div>
                    <p className="text-[#6B7280] text-xs mt-0.5">{service.description}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="text-[#D4AF37] font-bold text-sm">R$ {service.price}</span>
                      <span className="flex items-center gap-1 text-[#4A4A4A] text-xs">
                        <Icons.Clock className="w-3 h-3" /> {service.duration} min
                      </span>
                    </div>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all ${selected ? 'border-[#D4AF37] bg-[#D4AF37]' : 'border-[#2A2A2A]'}`}>
                    {selected && <Icons.Check className="w-3 h-3 text-[#0A0A0A]" />}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* STEP 2 — Barbers */}
        {booking.step === 2 && (
          <div className="space-y-3 slide-up">
            <p className="text-[#6B7280] text-xs mb-4">
              Serviço: <span className="text-[#D4AF37] font-semibold">{booking.selectedService?.name} · R$ {booking.selectedService?.price}</span>
            </p>
            {MOCK_BARBERS.map(barber => {
              const selected = booking.selectedBarber?.id === barber.id;
              return (
                <button
                  key={barber.id}
                  onClick={() => setBooking(b => ({ ...b, selectedBarber: barber }))}
                  className={`w-full p-4 rounded-2xl border flex items-start gap-4 transition-all card-hover ${
                    selected ? 'border-[#D4AF37] bg-[#D4AF37]/10' : 'border-[#1A1A1A] bg-[#111111]'
                  }`}
                >
                  <div className="relative flex-shrink-0">
                    <img src={barber.avatar} alt={barber.name} className="w-14 h-14 rounded-xl object-cover" />
                    <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-[#111111] ${barber.available ? 'bg-[#22C55E]' : 'bg-[#3A3A3A]'}`} />
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className="text-white font-bold text-sm">{barber.name}</h3>
                    <p className="text-[#6B7280] text-xs">{barber.specialty}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="flex items-center gap-1">
                        <Icons.Star className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span className="text-[#D4AF37] text-xs font-bold">{barber.rating}</span>
                        <span className="text-[#4A4A4A] text-xs">({barber.totalReviews})</span>
                      </span>
                      <span className="text-[#4A4A4A] text-xs">{barber.instagram}</span>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {barber.favoriteStyles.slice(0, 2).map(s => (
                        <span key={s} className="px-2 py-0.5 rounded-full bg-[#1A1A1A] border border-[#2A2A2A] text-[#9CA3AF] text-[9px]">{s}</span>
                      ))}
                    </div>
                    <div className="mt-2">
                      {barber.available ? (
                        <span className="text-[#22C55E] text-xs font-semibold">
                          {barber.queueCount === 0 ? '✓ Disponível agora' : `Fila: ${barber.queueCount} · ~${barber.waitTime} min`}
                        </span>
                      ) : (
                        <span className="text-[#4A4A4A] text-xs">Ocupado · {barber.waitTime} min espera</span>
                      )}
                    </div>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center mt-1 ${selected ? 'border-[#D4AF37] bg-[#D4AF37]' : 'border-[#2A2A2A]'}`}>
                    {selected && <Icons.Check className="w-3 h-3 text-[#0A0A0A]" />}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* STEP 3 — Date & Time */}
        {booking.step === 3 && (
          <div className="slide-up space-y-6">
            {/* Summary */}
            <div className="bg-[#111111] border border-[#1A1A1A] rounded-2xl p-4 flex items-center gap-4">
              <img src={booking.selectedBarber?.avatar} alt="" className="w-12 h-12 rounded-xl" />
              <div>
                <p className="text-white font-bold text-sm">{booking.selectedService?.name} com {booking.selectedBarber?.name}</p>
                <p className="text-[#D4AF37] text-sm font-semibold">R$ {booking.selectedService?.price} · {booking.selectedService?.duration} min</p>
              </div>
            </div>

            {/* Day picker */}
            <div>
              <h3 className="text-white font-bold text-sm mb-3">Escolha o dia</h3>
              <div className="flex gap-2 overflow-x-auto pb-2" style={{ scrollbarWidth: 'none' }}>
                {DAYS.map(day => {
                  const selected = booking.selectedDate === day;
                  return (
                    <button
                      key={day}
                      onClick={() => setBooking(b => ({ ...b, selectedDate: day, selectedTime: '' }))}
                      className={`flex-shrink-0 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all ${
                        selected ? 'gold-bg text-[#0A0A0A] border-transparent' : 'border-[#1A1A1A] bg-[#111111] text-[#6B7280]'
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Time slots */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-white font-bold text-sm">Horários disponíveis</h3>
                <div className="flex items-center gap-3 text-[10px]">
                  <span className="flex items-center gap-1 text-[#22C55E]"><span className="w-2 h-2 rounded bg-[#22C55E]/30 border border-[#22C55E]" />Livre</span>
                  <span className="flex items-center gap-1 text-[#3A3A3A]"><span className="w-2 h-2 rounded bg-[#1A1A1A] border border-[#2A2A2A]" />Ocupado</span>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {TIME_SLOTS_SAT.map(slot => {
                  const selected = booking.selectedTime === slot.time;
                  return (
                    <button
                      key={slot.time}
                      disabled={!slot.available}
                      onClick={() => slot.available && setBooking(b => ({ ...b, selectedTime: slot.time }))}
                      className={`py-2.5 rounded-xl text-xs font-bold transition-all border ${
                        selected ? 'gold-bg text-[#0A0A0A] border-transparent' :
                        slot.available ? 'bg-[#22C55E]/10 border-[#22C55E]/40 text-[#22C55E] active:scale-95' :
                        'bg-[#0E0E0E] border-[#1A1A1A] text-[#2A2A2A] cursor-not-allowed'
                      }`}
                    >
                      {slot.time}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom action */}
      <div className="px-5 pb-6 pt-3 bg-[#0A0A0A] border-t border-[#111111]">
        {booking.step < 3 ? (
          <button
            onClick={() => setBooking(b => ({ ...b, step: (b.step + 1) as 1 | 2 | 3 }))}
            disabled={(booking.step === 1 && !booking.selectedService) || (booking.step === 2 && !booking.selectedBarber)}
            className="w-full py-4 rounded-2xl gold-bg font-display font-bold text-[#0A0A0A] text-lg disabled:opacity-30 transition-all active:scale-95"
          >
            Continuar <Icons.ArrowRight className="inline w-5 h-5 ml-1" />
          </button>
        ) : (
          <button
            onClick={handleConfirm}
            disabled={!booking.selectedTime || loading}
            className="w-full py-4 rounded-2xl gold-bg font-display font-bold text-[#0A0A0A] text-lg disabled:opacity-30 transition-all active:scale-95 gold-glow"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                Confirmando...
              </span>
            ) : 'Confirmar Agendamento ✓'}
          </button>
        )}
      </div>
    </div>
  );
};
