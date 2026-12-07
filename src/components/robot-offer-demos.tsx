import { useEffect, useState } from "react";
import { Check, CheckCheck, ChevronDown, Clock, Pause, Play, Send, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import shopee from "@/assets/lojas/shopee.png";
import amazon from "@/assets/lojas/amazon.png";
import airfryer from "@/assets/vsl-airfryer-2.png";

function useDemoSequence() {
  const [phase, setPhase] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setReduced(media.matches);
      if (media.matches) setPhase(7);
    };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    if (paused || reduced) return;
    const timer = window.setInterval(() => setPhase((value) => (value + 1) % 10), 1000);
    return () => window.clearInterval(timer);
  }, [paused, reduced]);
  return { phase, paused, reduced, toggle: () => setPaused((value) => !value) };
}

function DemoPause({ demo, name }: { demo: ReturnType<typeof useDemoSequence>; name: string }) {
  if (demo.reduced) return null;
  const label = `${demo.paused ? "Retomar" : "Pausar"} animação ${name}`;
  return <Button variant="ghost" size="icon" className="ml-auto h-6 w-6 shrink-0 text-rs-on-dark hover:bg-rs-on-dark/20 hover:text-rs-on-dark" onClick={demo.toggle} aria-label={label} title={label}>{demo.paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}</Button>;
}

function DemoCheck({ selected }: { selected: boolean }) {
  return <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${selected ? "border-rs-pink bg-rs-pink text-rs-on-dark" : "border-rs-border bg-rs-card"}`}>{selected && <Check className="h-3 w-3" strokeWidth={3} />}</span>;
}

export function ConfigureOffersDemo() {
  const demo = useDemoSequence();
  const { phase } = demo;
  return (
    <div className="robot-offers-demo mt-6 overflow-hidden rounded-[16px] border border-rs-border bg-rs-purple-soft text-left">
      <div className="flex h-11 items-center gap-2 bg-rs-purple px-3 text-[13px] font-semibold text-rs-on-dark"><span className="h-2 w-2 shrink-0 rounded-full bg-rs-pink" />Configuração de ofertas<DemoPause demo={demo} name="das ofertas" /></div>
      <div className="flex h-[280px] flex-col gap-3 p-3">
        <div className="grid grid-cols-2 gap-2">
          {[[shopee, "Shopee"], [amazon, "Amazon"]].map(([image, name]) => <div key={name} className={`flex h-12 items-center justify-between rounded-xl border-2 px-3 ${phase >= 1 && name === "Shopee" ? "border-rs-pink bg-rs-pink-soft" : "border-rs-border bg-rs-card"}`}><img src={image} alt={name} className="h-6 w-auto max-w-[70px] object-contain" /><DemoCheck selected={phase >= 1 && name === "Shopee"} /></div>)}
        </div>
        <div className={`flex h-[78px] items-center gap-3 rounded-xl border p-2 ${phase >= 2 ? "border-rs-pink bg-rs-card" : "border-rs-border bg-rs-card"}`}>
          <img src={airfryer} alt="Air Fryer 4L" className="h-16 w-16 rounded-lg object-contain" />
          <div className="min-w-0 flex-1"><p className="text-[13px] font-semibold">Air Fryer 4L</p><p className="mt-1 text-[11px] text-rs-desc">{phase >= 2 ? "Produto selecionado" : "Escolha sua oferta"}</p></div><DemoCheck selected={phase >= 2} />
        </div>
        <div className="grid grid-cols-2 gap-2 text-[12px] text-rs-desc">
          <div>Categoria<div className={`mt-1 flex h-9 items-center justify-between rounded-lg border bg-rs-card px-2 text-[11px] text-rs-title ${phase === 3 ? "border-rs-pink" : "border-rs-border"}`}><span>{phase >= 4 ? "Casa e Cozinha" : phase === 3 ? "Casa e Cozinha" : "Selecionar"}</span><ChevronDown className="h-3 w-3 shrink-0" /></div></div>
          <div>Intervalo<div className={`mt-1 flex h-9 items-center justify-between rounded-lg border bg-rs-card px-2 text-[11px] text-rs-title ${phase === 5 ? "border-rs-pink" : "border-rs-border"}`}><span>{phase >= 5 ? "Diário" : "Selecionar"}</span><ChevronDown className="h-3 w-3 shrink-0" /></div></div>
        </div>
        <div className={`mt-auto flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-lg text-[11px] font-semibold ${phase >= 7 ? "bg-rs-green-soft text-rs-green" : "bg-rs-pink-soft text-rs-wine"}`}>
          {phase >= 7 && <Check className="h-3.5 w-3.5" />}{phase >= 7 ? "Configuração salva!" : phase === 6 ? "Salvando configuração…" : phase >= 5 ? "Intervalo definido" : phase >= 3 ? "Definindo as regras…" : phase >= 2 ? "Oferta selecionada" : phase >= 1 ? "Loja selecionada" : "Escolhendo a loja…"}
        </div>
      </div>
    </div>
  );
}

export function ActivateRobotDemo() {
  const demo = useDemoSequence();
  const { phase } = demo;
  return (
    <div className="robot-send-demo mt-6 overflow-hidden rounded-[16px] border border-rs-border bg-rs-green-soft text-left">
      <div className="flex h-11 items-center gap-2 bg-rs-green px-3 text-rs-on-dark"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-rs-on-dark/15"><Send className="h-3.5 w-3.5" /></span><div><p className="text-[11px] font-bold">ACHADINHOS NO RADAR</p><p className="text-[10px] text-rs-on-dark/80">Grupo de ofertas · WhatsApp</p></div><DemoPause demo={demo} name="do envio" /></div>
      <div className="flex h-[280px] flex-col gap-2 p-2">
        {phase < 3 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4">
            <div className={`flex h-12 w-12 items-center justify-center rounded-full ${phase >= 1 ? "bg-rs-green text-rs-on-dark" : "bg-rs-card text-rs-green"}`}><Zap className="h-6 w-6" /></div>
            <p className="text-[13px] font-semibold text-rs-green">{phase === 0 ? "Ativando seu robô…" : phase === 1 ? "Robô ativado!" : "Preparando a oferta…"}</p>
            <div className="flex h-9 items-center gap-1.5 rounded-lg bg-rs-card px-4" aria-label="Preparando mensagem">{[0, 1, 2].map((i) => <span key={i} className={`h-2 w-2 rounded-full ${phase >= i ? "bg-rs-green" : "bg-rs-border"}`} />)}</div>
          </div>
        ) : (
          <div className="robot-message-appear w-full min-w-0 rounded-lg rounded-tl-none bg-rs-card p-2">
            <p className="mb-1 text-[10px] font-bold text-rs-green">Vupia · Oferta do dia</p>
            <div className="relative overflow-hidden rounded-md bg-rec-green-soft"><img src={airfryer} alt="Air Fryer 4L" className="h-[74px] w-full object-contain" /><span className="absolute right-1.5 top-1.5 rounded bg-rs-pink px-1.5 py-0.5 text-[9px] font-bold text-rs-on-dark">OFERTA 🔥</span></div>
            <p className="mt-1.5 text-[12px] font-bold leading-tight">Air Fryer 4L · Sua cozinha merece!</p>
            <div className="mt-1 flex flex-wrap items-baseline gap-x-2 text-[11px] leading-tight"><span className="text-rs-desc line-through">De R$ 447,61</span><strong className="text-[13px] text-rs-green">🔥 Por R$ 299,90</strong></div>
            <p className="mt-1.5 text-[11px] font-semibold leading-tight">🛒 Compre aqui na Shopee:</p><p className="mt-0.5 break-all text-[11px] leading-tight text-rs-green underline">https://s.shopee.com.br/8kQ2mZ</p>
            <p className="mt-1.5 flex items-center justify-between gap-1 text-[9px] leading-tight text-rs-desc"><span>Link de afiliado · Exemplo de oferta</span><span className="flex shrink-0 items-center gap-1">09:41 {phase < 4 ? <Clock className="h-3 w-3" /> : phase < 5 ? <Check className="h-3 w-3" /> : <CheckCheck className="h-3 w-3 text-rs-green" />}</span></p>
          </div>
        )}
        <span className="mt-auto inline-flex h-5 shrink-0 items-center gap-1 text-[10px] font-semibold text-rs-green">{phase >= 5 && <Check className="h-3 w-3" strokeWidth={3} />}{phase >= 5 ? "Enviada automaticamente no grupo" : phase >= 3 ? "Enviando oferta para o grupo…" : "Automação iniciando…"}</span>
      </div>
    </div>
  );
}