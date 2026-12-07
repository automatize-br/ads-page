import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Check, Pause, Play, ScanLine, Send, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/vupia-logo-light.webp";

const groups = ["Promoções do Dia", "Achadinhos da Vupia", "Ofertas Imperdíveis"];

export function WhatsAppConnectionDemo() {
  const [phase, setPhase] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setReducedMotion(preference.matches);
      if (preference.matches) setPhase(7);
    };
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setInterval(() => setPhase((current) => (current + 1) % 10), 1000);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion]);

  const connected = phase >= 3;
  const active = phase >= 7;

  return (
    <div className="mt-6 overflow-hidden rounded-[16px] border border-rs-border bg-rs-pink-soft text-left" data-whatsapp-demo>
      <div className="flex h-11 items-center gap-3 bg-rs-wine px-3">
        <span className="flex gap-1" aria-hidden="true">{[0, 1, 2].map((i) => <span key={i} className="h-1.5 w-1.5 rounded-full bg-rs-on-dark/80" />)}</span>
        <img src={logo} alt="Vupia" className="h-5 w-auto" />
        {!reducedMotion && <Button variant="ghost" size="icon" className="ml-auto h-7 w-7 text-rs-on-dark hover:bg-rs-on-dark/20 hover:text-rs-on-dark" onClick={() => setPaused((value) => !value)} aria-label={paused ? "Retomar animação do WhatsApp" : "Pausar animação do WhatsApp"} title={paused ? "Retomar animação" : "Pausar animação"}>{paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}</Button>}
      </div>
      <div className="flex h-[280px] flex-col p-3">
        <div className={`flex h-10 shrink-0 items-center gap-2 rounded-xl border border-rs-border bg-rs-card px-3 text-[13px] font-medium ${connected ? "text-rs-green" : "text-rs-wine"}`}>
          <Send className="h-4 w-4 shrink-0" /><span className="flex-1">{connected ? "WhatsApp conectado" : "Conectando WhatsApp…"}</span>{connected && <Check className="h-4 w-4" />}
        </div>
        {!connected ? (
          <div className="mt-3 flex flex-1 flex-col items-center justify-center gap-2 rounded-xl bg-rs-card p-3">
            <div className="whatsapp-qr relative h-[136px] w-[136px] overflow-hidden rounded-lg border border-rs-border bg-rs-card p-2" aria-label="Demonstração de leitura do QR Code">
              <QRCodeSVG value="Vupia — demonstração de conexão do WhatsApp" size={118} className="h-full w-full text-rs-title" fgColor="currentColor" bgColor="transparent" />
              <div className={`whatsapp-scan absolute inset-x-0 h-1 bg-rs-green ${paused ? "whatsapp-animation-paused" : ""}`} aria-hidden="true" />
            </div>
            <span className="flex items-center gap-1.5 text-[12px] font-medium text-rs-green"><ScanLine className="h-3.5 w-3.5" />{phase < 2 ? "Escaneando QR Code…" : "QR Code reconhecido!"}</span>
          </div>
        ) : (
          <div className="whatsapp-groups mt-3 flex flex-1 flex-col justify-center rounded-xl bg-rs-card p-2">
            <p className="px-1 pb-2 text-[12px] font-semibold text-rs-title">Grupos que vão receber as ofertas</p>
            <ul className="divide-y divide-rs-border rounded-lg border border-rs-border">
              {groups.map((group, index) => {
                const selected = phase >= index + 4;
                return <li key={group} className={`flex h-10 items-center gap-2 px-2 text-[12px] transition-colors ${selected ? "bg-rs-green-soft" : "bg-rs-card"}`}><Users className="h-4 w-4 shrink-0 text-rs-pink" /><span className="min-w-0 flex-1 text-rs-title">{group}</span><span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${selected ? "border-rs-green bg-rs-green text-rs-on-dark" : "border-rs-border"}`}>{selected && <Check className="h-3 w-3" />}</span></li>;
              })}
            </ul>
            <p className={`mt-2 flex h-5 items-center justify-center gap-1 text-[11px] font-semibold ${active ? "text-rs-green" : "text-rs-desc"}`}>{active && <Check className="h-3.5 w-3.5" />}{active ? "3 grupos ativados para receber ofertas" : "Selecionando seus grupos…"}</p>
          </div>
        )}
      </div>
    </div>
  );
}