import { useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import proofRafaela from "@/assets/proof-rafaela.jpg";
import proofTatiane from "@/assets/proof-tatiane.jpg";
import proofFelipe from "@/assets/proof-felipe.jpg";
import proofJuliana from "@/assets/proof-juliana.jpg";
import amb1 from "@/assets/amb-1.jpg";
import proofGroupAmanda from "@/assets/proof-group-amanda.webp";
import proofGroupRicardo from "@/assets/proof-group-ricardo.webp";
import proofGroupJacqueline from "@/assets/proof-group-jacqueline.webp";
import proofGroupLucas from "@/assets/proof-group-lucas.webp";
import proofGroupMarcos from "@/assets/proof-group-marcos.webp";
import roboPrime from "@/assets/robo-prime.webp";
import roboPlus from "@/assets/robo-plus.webp";
import roboUltra from "@/assets/robo-ultra.webp";
import { Link, createFileRoute } from "@tanstack/react-router";
import {
  Check, Search, Megaphone,
  Send, Menu,
  Play, Users, Home, Settings, Link2, Volume2, Maximize2,
  Ticket, Star,
  Instagram,
  Minus, ChevronRight,
  ListChecks, AtSign, FilePenLine,
  ShoppingBag, Zap, Copy, Download, MousePointerClick,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { AnimatedResources } from "@/components/animated-resources";
import { WhatsAppConnectionDemo } from "@/components/whatsapp-connection-demo";
import { ConfigureOffersDemo, ActivateRobotDemo } from "@/components/robot-offer-demos";
import logoLightSrc from "@/assets/vupia-logo-light.webp";
const logoLight = { url: logoLightSrc };
import logoDarkSrc from "@/assets/vupia-logo-dark.webp";
const logoDark = { url: logoDarkSrc };
import shopeeLogo from "@/assets/lojas/shopee.png";
import amazonLogo from "@/assets/lojas/amazon.png";
import mercadoLivreLogo from "@/assets/mercado-livre-transparent.png";
import aliexpressLogo from "@/assets/lojas/aliexpress.png";
import temuLogo from "@/assets/lojas/temu.png";
import { vupiaConfig } from "@/lib/vupia-config";
import { canonical, organizationSchema, websiteSchema, softwareAppSchema } from "@/lib/seo";
import cover from "@/assets/video-cover.jpg";
import vslAirfryer from "@/assets/vsl-airfryer.png";
import vslHeadphone from "@/assets/vsl-headphone.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vupia — Mais ofertas nos seus grupos, mais tempo para você" },
      { name: "description", content: "Encontre ofertas das suas lojas favoritas, organize e programe os envios para seus grupos de WhatsApp com a Vupia." },
      { property: "og:title", content: "Vupia — Oferta boa a gente compartilha" },
      { property: "og:description", content: "Encontre, organize e programe ofertas para seus grupos de WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [canonical("/")],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(organizationSchema()) },
      { type: "application/ld+json", children: JSON.stringify(websiteSchema()) },
      { type: "application/ld+json", children: JSON.stringify(softwareAppSchema()) },
    ],
  }),
  component: Index,
});

const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-110 shadow-glow";
const btnGhost =
  "inline-flex items-center justify-center gap-2 rounded-full border border-ink-border px-6 py-3 text-sm font-semibold text-ink-foreground transition hover:bg-ink-surface";
const eyebrow = "text-xs font-bold uppercase tracking-[0.18em] text-primary";


function Logo({ variant = "dark", className = "h-8 w-auto" }: { variant?: "dark" | "light"; className?: string }) {
  return (
    <img
      src={variant === "light" ? logoLight.url : logoDark.url}
      alt="Vupia"
      width={360}
      height={variant === "light" ? 120 : 153}
      className={`block h-8 w-auto ${className}`}
    />
  );
}

function Header() {
  return (
    <header className="relative z-30 border-b border-border bg-card">
      <div className="mx-auto flex h-[62px] w-full max-w-[1108px] items-center justify-between gap-4 px-4 sm:px-9 md:h-[72px]">
        <a href="#topo" className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4" aria-label="Vupia — início"><Logo /></a>
        <nav className="hidden items-center gap-7 whitespace-nowrap text-[15px] font-medium xl:gap-8 lg:flex" aria-label="Navegação principal">
          <Link to="/como-funciona" className="transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4">Como funciona</Link>
          <a href="#beneficios" className="transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4">Recursos</a>
          <a href="#reconhecimento" className="transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4">Indique e ganhe</a>
          <a href="#oferta" className="transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4">Planos</a>
        </nav>
        <nav className="hidden items-center gap-5 whitespace-nowrap text-[15px] font-medium md:flex lg:hidden" aria-label="Navegação principal (tablet)">
          <Link to="/como-funciona" className="transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4">Como funciona</Link>
          <a href="#oferta" className="transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4">Planos</a>
        </nav>
        <div className="hidden shrink-0 items-center gap-3 sm:flex">
          <Button asChild variant="ghost" className="h-10 rounded-full px-4 hover:bg-muted">
            <a href={vupiaConfig.loginUrl} target="_blank" rel="noopener noreferrer">Entrar</a>
          </Button>
          <Button asChild className="h-12 rounded-full px-7 font-semibold shadow-none">
            <a href="#oferta">Começar agora</a>
          </Button>
        </div>
        <details className="group relative sm:hidden">
          <summary className="grid h-10 w-10 cursor-pointer list-none place-items-center rounded-full border border-border text-foreground focus-visible:outline-2 focus-visible:outline-offset-2" aria-label="Abrir menu"><Menu className="h-5 w-5" /></summary>
          <nav className="absolute right-0 top-12 grid w-56 gap-1 rounded-2xl border border-border bg-card p-3 shadow-soft" aria-label="Navegação móvel">
            <Link to="/como-funciona" className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted">Como funciona</Link>
            <a href="#beneficios" className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted">Recursos</a>
            <a href="#reconhecimento" className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted">Indique e ganhe</a>
            <a href="#oferta" className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted">Planos</a>
            <a href={vupiaConfig.loginUrl} target="_blank" rel="noopener noreferrer" className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted">Entrar</a>
            <a href="#oferta" className="mt-1 rounded-lg bg-primary px-3 py-2 text-center text-sm font-semibold text-primary-foreground">Começar agora</a>
          </nav>
        </details>
      </div>
    </header>
  );
}

function Hero() {
  const avatars = [proofRafaela, proofFelipe, proofTatiane, proofJuliana, amb1];
  return (
    <section id="topo" className="relative bg-background text-foreground">
      <Header />
      <div className="container-v flex flex-col items-center px-[18px] pb-14 pt-8 text-center md:pb-20 md:pt-12">
        <p className="mb-5 inline-flex items-center rounded-full bg-[color-mix(in_oklab,var(--primary)_10%,transparent)] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-primary md:text-xs">
          Simples, rápido e automático
        </p>
        <h1 className="max-w-[1160px] text-balance text-[clamp(1.875rem,7.2vw,2.125rem)] font-extrabold leading-[1.05] tracking-[-0.04em] md:text-[clamp(2.5rem,4.6vw,3.75rem)] md:font-bold md:leading-[1.08]">
          O robô que escolhe as melhores ofertas
          <br className="hidden md:block" />
          {" "}e divulga <span className="text-primary">no seu WhatsApp</span>
        </h1>
        <p className="mt-5 max-w-[700px] text-pretty text-[17px] leading-[1.5] text-muted-foreground md:text-lg">
          Você conecta uma vez, escolhe o que quer divulgar e o robô filtra, formata e envia as ofertas do dia nos seus grupos. Aperte o play e veja funcionando.
        </p>
        <div className="mt-8 hidden items-center gap-4 md:flex">
          <Button asChild className="h-[56px] rounded-full px-8 text-base font-semibold shadow-soft">
            <a href="#oferta">Ative por R$ 14,90 <ChevronRight className="ml-1 h-4 w-4" /></a>
          </Button>
          <Button asChild variant="outline" className="h-[56px] rounded-full border-2 border-primary px-8 text-base font-semibold text-primary hover:bg-[color-mix(in_oklab,var(--primary)_6%,transparent)] hover:text-primary">
            <a href="#video-hero"><Play className="mr-1 h-4 w-4 fill-current" /> Assistir vídeo</a>
          </Button>
        </div>
        <div className="order-last mt-6 flex flex-col items-center gap-2 md:order-none md:mt-7 md:flex-row md:gap-3">
          <div className="flex -space-x-2">
            {avatars.map((src, i) => (
              <img key={i} src={src} alt="" width="36" height="36" className="h-9 w-9 rounded-full border-2 border-background object-cover" />
            ))}
          </div>
          <p className="text-sm text-muted-foreground">Mais de <strong className="font-bold text-foreground">2000 afiliados</strong> já usam a Vupia</p>
        </div>
        <div id="video-hero" className="mt-8 w-full max-w-[980px] scroll-mt-24 overflow-hidden rounded-[18px] border border-border shadow-[0_30px_80px_-30px_color-mix(in_oklab,var(--primary)_45%,transparent)] md:mt-10 md:rounded-[24px]">
          <YoutubeVslPlayer videoId="OxTVbiKqox0" />
        </div>
      </div>
    </section>
  );
}

function StepHeader({ n, title, desc }: { n: string; title: string; desc: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rs-pink-soft text-base font-extrabold text-rs-pink">{n}</span>
      <div className="min-w-0 flex-1 text-left [container-type:inline-size]">
        <h3 className="whitespace-nowrap text-[clamp(10px,8cqw,18px)] font-bold leading-tight text-rs-title">{title}</h3>
        <p className="mt-1.5 text-[16px] leading-[1.5] text-rs-desc">{desc}</p>
      </div>
    </div>
  );
}

function RobotSteps() {
  return (
    <section id="como-funciona" className="scroll-mt-24 bg-rs-bg py-14 text-rs-title md:py-24">
      <div className="container-v max-w-[1180px] text-center">
        <p className="text-[11px] font-bold uppercase tracking-[2.5px] text-rs-pink sm:text-xs">Configure uma vez. Automatize sua rotina.</p>
        <h2 className="mx-auto mt-5 text-[clamp(2.1rem,7vw,3.4rem)] font-extrabold leading-[1.08] tracking-[-0.035em]">
          Seu robô trabalhando<br /><span className="text-rs-pink">em 3 passos.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-[640px] text-[16px] text-rs-desc md:text-[18px]">Conecte seu WhatsApp, escolha suas ofertas e ative os envios automáticos.</p>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <article className="rounded-[24px] border border-rs-border bg-rs-card p-7 shadow-sm">
            <StepHeader n="01" title="Conecte seu WhatsApp" desc="Escolha a conta e os grupos que vão receber suas ofertas." />
            <WhatsAppConnectionDemo />
          </article>

          <article className="rounded-[24px] border border-rs-border bg-rs-card p-7 shadow-sm">
            <StepHeader n="02" title="Configure suas ofertas" desc="Defina as lojas, os produtos e as regras de divulgação." />
            <ConfigureOffersDemo />
          </article>

          <article className="rounded-[24px] border border-rs-border bg-rs-card p-7 shadow-sm">
            <StepHeader n="03" title="Ative seu robô" desc="O robô prepara as mensagens e envia conforme suas regras." />
            <ActivateRobotDemo />
          </article>
        </div>

        <a href="#oferta" className="mt-10 inline-flex items-center gap-2 rounded-full bg-rs-pink px-10 py-4 text-[17px] font-bold text-rs-on-dark shadow-lg transition-transform hover:-translate-y-0.5">
          Quero ativar meu robô <ChevronRight className="h-5 w-5" />
        </a>
      </div>
    </section>
  );
}

type FunctionTab = {
  id: string;
  label: string;
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  videoId: string;
  title: string;
  desc: string;
  items: string[];
};

const functionTabs: [FunctionTab, ...FunctionTab[]] = [
  {
    id: "shopee",
    label: "Ofertas Shopee",
    icon: ShoppingBag,
    videoId: "07923ed8-9a36-4ed4-9054-7298d3414319",
    title: "As maiores comissões no automático",
    desc: "Via API oficial da Shopee, o robô garimpa as ofertas que pagam mais e dispara nos seus grupos automaticamente.",
    items: [
      "API oficial da Shopee integrada sem gambiarra",
      "Filtro diário das ofertas com maiores comissões",
      "Robô dispara direto nos seus grupos com seu link",
    ],
  },
  {
    id: "automaticas",
    label: "Ofertas automáticas",
    icon: Zap,
    videoId: "3f42d62d-8d31-4e1f-953e-63dd10dfea23",
    title: "Disparo no piloto automático 24h",
    desc: "O robô filtra as maiores comissões da Shopee, Mercado Livre e Amazon, escolhe os horários e dispara sozinho em todos os seus grupos, mesmo com você offline.",
    items: [
      "Filtro automático das maiores comissões (Shopee, Mercado Livre e Amazon)",
      "Disparos agendados e rodando 24h no piloto automático",
      "Envio simultâneo para todos os seus grupos pré-definidos",
    ],
  },
  {
    id: "copiador",
    label: "Copiador de ofertas",
    icon: Copy,
    videoId: "c45e3187-dd47-48f3-8acc-255792e6b348",
    title: "Copie ofertas com seu link",
    desc: "O robô lê outros grupos de ofertas, filtra por palavras-chave e plataformas que você escolher e envia no seu grupo já com o seu link de afiliado, sem você copiar nada.",
    items: [
      "Filtro por palavras-chave e plataformas escolhidas",
      "Troca automática para o seu link de afiliado",
      "Robô copia e envia sozinho no seu grupo",
    ],
  },
  {
    id: "cupons",
    label: "Cupons",
    icon: Ticket,
    videoId: "9b47da28-78d7-4197-93c1-05bd2de87220",
    title: "Cupons que destravam vendas",
    desc: "Cadastre seus links de cupons de afiliado e o robô dispara sozinho nos seus grupos e nas suas ofertas.",
    items: [
      "Cupons por código ou link prontos",
      "Disparo direto nas ofertas dos grupos",
      "Mais clique e conversão sem trabalho manual",
    ],
  },
  {
    id: "analise",
    label: "Análise de grupos",
    icon: Users,
    videoId: "d1ef067d-58b9-4d34-8d5e-60caf81083e3",
    title: "Raio-X de quem tá no grupo",
    desc: "O robô monitora novos membros, quem tá ativo e o ritmo de cada grupo sem você ficar conferindo um por um na mão.",
    items: [
      "Entrada de novos membros rastreada",
      "Quem tá ativo e interagindo nos grupos",
      "Comparativo rápido do movimento de cada grupo",
    ],
  },
  {
    id: "enquetes",
    label: "Enquetes",
    icon: ListChecks,
    videoId: "c211dddb-6054-4f55-8add-d1980368507b",
    title: "Puxe o que o grupo quer comprar",
    desc: "O robô dispara enquetes nos grupos para você descobrir o que o pessoal pede e mandar as ofertas certas sem perder tempo.",
    items: [
      "Enquetes prontas com opções nos grupos",
      "Disparo rápido para movimentar o WhatsApp",
      "Votos na tela para acertar as ofertas",
    ],
  },
];

function MainFunctions() {
  const [activeId, setActiveId] = useState(functionTabs[0].id);
  const stripRef = useRef<HTMLDivElement>(null);
  const activeTab = functionTabs.find((tab) => tab.id === activeId) ?? functionTabs[0];
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setActiveId((current) => {
        const i = functionTabs.findIndex((t) => t.id === current);
        return functionTabs[(i + 1) % functionTabs.length]!.id;
      });
    }, 4000);
    return () => clearInterval(id);
  }, [playing]);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip || strip.scrollWidth <= strip.clientWidth) return;
    const tab = strip.querySelector<HTMLElement>(`[data-tab="${activeId}"]`);
    if (!tab) return;
    strip.scrollTo({
      left: Math.max(0, tab.offsetLeft - strip.clientWidth / 2 + tab.clientWidth / 2),
      behavior: "smooth",
    });
  }, [activeId]);

  return (
    <section id="principais-funcoes" className="scroll-mt-24 bg-functions-bg px-5 py-12 text-functions-title md:px-6 md:py-20 lg:px-8">
      <div className="mx-auto w-full max-w-[1200px]">
        <p className="text-center text-[10px] font-semibold uppercase tracking-[1.5px] text-functions-accent sm:text-xs sm:tracking-[2px]">
          Principais funções
        </p>
        <h2 className="mx-auto mt-4 max-w-[900px] text-balance text-center text-[clamp(1.75rem,7vw,2rem)] font-extrabold leading-[1.08] tracking-[-0.035em] md:text-4xl md:font-bold md:leading-[1.1] lg:text-5xl">
          Venda mais com <span className="text-functions-accent">achadinhos</span>
        </h2>
        <p className="mx-auto mt-4 max-w-[800px] text-balance text-center text-[15px] leading-[1.55] text-functions-desc md:text-[17px]">
          Encontre ofertas, automatize envios e acompanhe vendas.
        </p>

        <div
          ref={stripRef}
          role="tablist"
          aria-label="Principais funções da Vupia"
          className="no-scrollbar mt-8 flex w-full flex-nowrap gap-2 overflow-x-auto pb-1 md:mt-10 lg:mx-auto lg:justify-center"
        >
          {functionTabs.map((tab) => {
            const isActive = tab.id === activeId;
            const TabIcon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`feature-tab-${tab.id}`}
                data-tab={tab.id}
                aria-selected={isActive}
                aria-controls="feature-panel"
                onClick={() => { setActiveId(tab.id); setPlaying(false); }}
                className={cn(
                  "inline-flex h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-[14px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                  isActive
                    ? "border-primary bg-primary text-primary-foreground shadow-[0_10px_24px_-12px_color-mix(in_oklab,var(--primary)_70%,transparent)]"
                    : "border-functions-card-border bg-functions-card text-functions-title hover:border-functions-accent hover:text-functions-accent",
                )}
              >
                <TabIcon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
        <div className="mt-3 flex justify-center">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="text-[12px] font-medium text-functions-desc underline-offset-4 hover:text-functions-accent hover:underline"
          >
            {playing ? "Pausar troca automática" : "Retomar troca automática"}
          </button>
        </div>

        <div
          id="feature-panel"
          role="tabpanel"
          aria-labelledby={`feature-tab-${activeTab.id}`}
          className="mt-6 grid gap-6 rounded-[28px] border-2 border-primary bg-functions-card p-4 shadow-functions-card md:p-6 lg:grid-cols-[1fr_1.35fr] lg:gap-10 lg:p-8"
        >
          <div className="order-first lg:order-none lg:col-start-2 lg:row-start-1">
            <div className="overflow-hidden rounded-[22px] bg-functions-video-bg">
              <HostVslPlayer videoId={activeTab.videoId} />
            </div>
          </div>
          <div className="grid lg:col-start-1 lg:row-start-1">
            {functionTabs.map((tab) => {
              const isActive = tab.id === activeId;
              return (
                <div
                  key={tab.id}
                  className={cn("col-start-1 row-start-1 self-center", isActive ? "" : "invisible")}
                  aria-hidden={isActive ? undefined : true}
                >
                  <h3 className="text-[22px] font-extrabold leading-[1.15] tracking-[-0.025em] text-functions-title lg:text-[clamp(18px,1.65vw,22px)]">
                    {tab.title}
                  </h3>
                  <p className="mt-3 max-w-[560px] text-[15px] leading-[1.55] text-functions-desc md:text-base">
                    {tab.desc}
                  </p>
                  <ul className="mt-4 space-y-3">
                    {tab.items.map((item) => (
                      <li key={item} className="flex items-center gap-3">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/12" aria-hidden="true">
                          <Check className="h-3.5 w-3.5 text-primary" strokeWidth={3} />
                        </span>
                        <span className="text-[14px] font-semibold leading-snug text-functions-title md:text-[15px]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function WhatsAppIcon({ className = "" }: { className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}


const vslRows = [
  { img: vslAirfryer, name: "Air Fryer Digital 4L", store: "Shopee · WhatsApp", when: "09:15" },
  { img: vslHeadphone, name: "Fone Bluetooth sem fio", store: "Amazon · WhatsApp", when: "16:30" },
  { img: vslAirfryer, name: "Tênis esportivo casual", store: "Mercado Livre · WhatsApp", when: "19:00" },
];
const vslTabs = ["Visão geral", "Envios", "Lojas", "WhatsApp"];
const vslNav = [[Home, "Início"], [Search, "Explorar ofertas"], [Settings, "Automações"], [Users, "Meus grupos"], [Link2, "Integrações"]];

const YOUTUBE_VSL_ID = "OxTVbiKqox0";

function YoutubeVslPlayer({
  videoId = YOUTUBE_VSL_ID,
  title = "Vupia — como funciona",
}: {
  videoId?: string;
  title?: string;
}) {
  return (
    <div className="aspect-video w-full overflow-hidden bg-black">
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&playsinline=1`}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="h-full w-full border-0"
      />
    </div>
  );
}

function HostVslPlayer({ videoId = "16ce43d8-d8ff-442f-89fc-7c5eeaebd26f" }: { videoId?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const player = document.createElement("hostvsl-player");
    player.setAttribute("id", `vid-${videoId}`);
    player.setAttribute(
      "data-video",
      `https://prod-hostvsl.b-cdn.net/bf740540-7398-4153-9db7-a41a6866c02d/${videoId}/videoInformations.js?VIDEO_ORIGIN=ORIGINAL`,
    );
    el.appendChild(player);
    if (!document.querySelector('script[src="https://script-prod.b-cdn.net/V0.700/hostvsl-player.js"]')) {
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://script-prod.b-cdn.net/V0.700/hostvsl-player.js";
      document.body.appendChild(script);
    }
    return () => {
      player.remove();
    };
  }, [videoId]);
  return <div ref={ref} className="aspect-video w-full" />;
}


function AvailablePlatforms() {
  const platforms = [
    { name: "Shopee", caption: "API oficial integrada", logo: shopeeLogo },
    { name: "Mercado Livre", caption: "Catálogo completo", logo: mercadoLivreLogo },
    { name: "AliExpress", caption: "Achadinhos importados", logo: aliexpressLogo },
    { name: "Temu", caption: "Preços baixos", logo: temuLogo },
    { name: "Amazon", caption: "API oficial integrada", logo: amazonLogo },
  ];

  return (
    <section aria-labelledby="platforms-title" className="bg-platforms-card px-5 py-14 text-platforms-title md:px-6">
      <div className="mx-auto max-w-[1070px] text-center">
        <p className="text-[11px] font-medium uppercase text-rs-pink">Integrações</p>
        <h2 id="platforms-title" className="mt-3 text-[30px] font-bold leading-tight md:text-[36px]">Plataformas disponíveis</h2>
        <p className="mx-auto mt-4 max-w-[570px] text-[15px] leading-6 text-platforms-desc">
          O seu robô garimpa as melhores comissões nestas lojas e envia nos seus grupos sem você fazer tudo na mão.
        </p>
        <div className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
          {platforms.map((platform) => (
            <article key={platform.name} className="flex min-h-[152px] flex-col items-center justify-center rounded-lg border border-platforms-dashed-border bg-platforms-card px-3 py-4">
              <div className="flex h-16 w-full items-center justify-center">
                <img src={platform.logo} alt={platform.name} className="max-h-14 w-auto max-w-[128px] object-contain" loading="lazy" />
              </div>
              <h3 className="mt-3 text-[15px] font-semibold">{platform.name}</h3>
              <p className="mt-1 text-[13px] text-platforms-desc">{platform.caption}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const comparisonPairs: [string, string][] = [
  ["Perder horas caçando oferta boa todo dia", "Garimpo diário das ofertas com melhores comissões"],
  ["Copiar, colar e converter link um por um", "Links de afiliado prontos sem converter na mão"],
  ["Ficar preso no celular postando de grupo em grupo", "Disparos automáticos nos seus grupos no WhatsApp"],
  ["Grupos parados quando você não tem tempo", "Configura uma vez e o robô toca o fluxo sozinho"],
  ["Cansaço e risco de desistir por falta de rotina", "Mais constância nos grupos sem depender do seu tempo"],
];

function Comparison() {
  return (
    <section className="bg-steps-background py-14 text-steps-foreground md:py-[72px]">
      <div className="mx-auto w-full max-w-[1200px] px-4 text-center sm:px-6 md:px-8">
        <p className="text-[11px] font-semibold uppercase tracking-[2px] text-steps-rose sm:text-xs">
          Trabalho manual vs. robô
        </p>
        <h2 className="mx-auto mt-4 max-w-[340px] text-balance text-[clamp(1.5rem,6.6vw,1.75rem)] font-extrabold leading-[1.15] tracking-[-0.03em] md:max-w-none md:text-[clamp(1.75rem,4.2vw,3.5rem)] md:leading-[1.12]">
          <span className="text-steps-foreground md:block">Chega de perder tempo com link</span>{" "}
          <span className="text-steps-rose md:block">deixe o Robô rodar sozinho</span>
        </h2>
        <p className="mx-auto mt-4 max-w-[560px] text-balance text-[15px] leading-[1.55] text-steps-body md:text-lg">
          Configure uma vez e deixe o robô caçar as melhores comissões enquanto você não encosta em link.
        </p>

        {/* Desktop: dois cards lado a lado */}
        <div className="mx-auto mt-10 hidden gap-6 md:grid md:grid-cols-2">
          <div className="rounded-[20px] border border-steps-manual-border/60 bg-steps-card-dark p-7 text-left lg:p-8">
            <h3 className="text-lg font-bold text-steps-manual-ink">Fazendo na mão</h3>
            <ul className="mt-5 divide-y divide-steps-manual-border/50">
              {comparisonPairs.map(([manual]) => (
                <li key={manual} className="flex min-h-[52px] items-center gap-3 py-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-steps-manual-border/40 text-steps-manual-muted">
                    <Minus className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  <span className="text-base text-steps-manual-muted lg:whitespace-nowrap">{manual}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[20px] border border-primary/60 bg-card p-7 text-left shadow-soft lg:p-8">
            <h3 className="inline-flex rounded-full bg-stores-bg px-4 py-1.5 text-lg font-bold text-primary">Com o Robô da Vupia</h3>
            <ul className="mt-5 divide-y divide-stores-border/70">
              {comparisonPairs.map(([, vupia]) => (
                <li key={vupia} className="flex min-h-[52px] items-center gap-3 py-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  <span className="text-base font-medium text-stores-title lg:whitespace-nowrap">{vupia}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Mobile/tablet: comparação por pares */}
        <div className="mx-auto mt-8 space-y-4 md:hidden">
          {comparisonPairs.map(([manual, vupia]) => (
            <div key={manual} className="overflow-hidden rounded-[20px] border border-steps-border bg-steps-card-dark text-left">
              <div className="flex items-start gap-3 border-b border-steps-manual-border/50 px-5 py-4">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-steps-manual-border/40 text-steps-manual-muted">
                  <Minus className="h-3.5 w-3.5" strokeWidth={2.5} />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[1.5px] text-steps-manual-muted/80">Fazendo na mão</p>
                  <p className="mt-1 text-[15px] leading-snug text-steps-manual-muted">{manual}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-card px-5 py-4">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[1.5px] text-primary">Com o Robô da Vupia</p>
                  <p className="mt-1 text-[15px] font-medium leading-snug text-stores-title">{vupia}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Button asChild className="mt-9 h-[54px] w-full rounded-full px-[30px] text-base font-semibold shadow-soft sm:w-auto">
          <a href="#oferta">Ativar meu robô por R$ 14,90</a>
        </Button>
      </div>
    </section>
  );
}

function Offer() {
  // Planos: Plus, Prime e Ultra. Anual = 18% off parcelado; Pix = 17% off do total parcelado.
  type Cap = { whatsapp: number; groups: number | "ilimitados"; automations: number; monitoring: number; interval: number };
  type Tier = { label: string; name: string; robotName: string; benefit: string; price: number; cap: Cap; urls: { monthly: string; annual: string }; basic?: boolean; robot: string };
  const business: Tier = { label: "", name: "Prime", robotName: "Robô Prime", benefit: "Expanda sua divulgação para mais lojas", price: 29.9, cap: { whatsapp: 1, groups: 25, automations: 2, monitoring: 1, interval: 15 }, urls: { monthly: "https://pay.cakto.com.br/3fd27pa", annual: "https://pay.cakto.com.br/mitomyk" }, robot: roboPrime };
  const essencial: Tier = { label: "", name: "Plus", robotName: "Robô Plus", benefit: "Comece pela Shopee no automático", price: 14.9, cap: { whatsapp: 1, groups: 15, automations: 1, monitoring: 0, interval: 30 }, urls: { monthly: "https://pay.cakto.com.br/f2wfd3z", annual: "https://pay.cakto.com.br/89tji5j" }, basic: true, robot: roboPlus };
  const pro: Tier = { label: "", name: "Ultra", robotName: "Robô Ultra", benefit: "Mais capacidade para seus grupos", price: 69.9, cap: { whatsapp: 2, groups: 35, automations: 5, monitoring: 3, interval: 10 }, urls: { monthly: "https://pay.cakto.com.br/r29pbgf", annual: "https://pay.cakto.com.br/3dffcxk" }, robot: roboUltra };
  const featureItems: Array<[string, boolean]> = [["Enquetes", true], ["Análise de membros", true], ["Métricas Shopee", true], ["Envio manual", false], ["Disparo em massa", false], ["Menção a todos os participantes", false], ["Agendamento de horários", false], ["Envio automático de cupons", false], ["Templates editáveis", false], ["Baixar vídeos", false]];

  const [annual, setAnnual] = useState(false);
  const brl = (n: number) => n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const priceLabel = (n: number) => (Number.isInteger(n) ? String(n) : brl(n));

  const CheckBadge = () => (
    <span className="grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full bg-offer-rose">
      <Check className="h-3 w-3 text-primary-foreground" strokeWidth={3.5} />
    </span>
  );
  const Card = ({ tier, featured = false }: { tier: Tier; featured?: boolean }) => {
    const installment = Math.round(tier.price * 0.82 * 100) / 100;
    const total = Math.round(installment * 12 * 100) / 100;
    const pix = Math.round(total * 0.83 * 100) / 100;
    const capItems: Array<[string | number | null, string, string?]> = [
      [tier.cap.whatsapp, tier.cap.whatsapp > 1 ? "conexões de WhatsApp" : "conexão de WhatsApp"],
      tier.cap.groups === "ilimitados" ? [null, "Grupos de envio ilimitados"] : [tier.cap.groups, "grupos de envio"],
      [null, "Ofertas nos grupos a cada", `${tier.cap.interval} min`],
      [tier.cap.automations, tier.cap.automations > 1 ? "robôs de ofertas rodando 24h" : "robô de ofertas rodando 24h"],
      [tier.cap.monitoring, "Modo Copiador"],
    ];
    return (
      <div className={`relative flex flex-col overflow-hidden rounded-[20px] border bg-card ${featured ? "border-2 border-offer-rose shadow-[0_30px_80px_rgb(36_27_35/18%)] lg:-mt-3" : "border-offer-rose/20 shadow-[0_20px_60px_rgb(36_27_35/8%)]"}`}>
        <div className={`flex flex-col justify-center px-6 pb-5 pt-8 text-center lg:min-h-[288px] ${featured ? "bg-ink text-ink-foreground" : ""}`}>
          <div className="relative mx-auto mb-3">
            {featured && <div aria-hidden className="absolute left-1/2 top-1/2 h-[150%] w-[140%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(217_29_99/45%),transparent)] blur-xl" />}
            <img src={tier.robot} alt={`Robô do plano ${tier.name}`} width="160" height="160" loading="lazy" decoding="async" className="relative mx-auto h-[120px] w-auto object-contain lg:h-36" />
          </div>
          {annual ? (
            <>
              <p className={`text-[13px] font-bold uppercase tracking-[0.16em] ${featured ? "text-steps-rose" : "text-offer-rose"}`}>{tier.robotName}</p>
              <h3 className="mt-1 font-display text-[24px] font-extrabold leading-[1.05] tracking-[-0.02em]">Plano anual parcelado</h3>
            </>
          ) : (
            <h3 className="font-display text-[27px] font-bold tracking-[-0.02em] lg:text-[30px]">{tier.robotName}</h3>
          )}
          <p className={`mx-auto mt-2 min-h-[40px] max-w-[260px] text-[14px] leading-[20px] ${featured ? "text-ink-foreground/75" : "text-muted-foreground"}`}>{tier.benefit}</p>
        </div>
        <div className="flex flex-1 flex-col px-6 pb-7 pt-4">
          <div className="text-center">
            {annual ? (
              <>
                <p className="text-[15px] font-semibold text-muted-foreground line-through">R$ {priceLabel(tier.price)}/mês</p>
                <p className="mt-1 whitespace-nowrap font-display font-extrabold leading-none tracking-[-0.03em]"><span className="text-[20px]">12× de R$ </span><span className="text-[clamp(2.4rem,4vw,3.25rem)]">{brl(installment)}</span></p>
                <p className="mt-2 text-[14px] text-muted-foreground">ou R$ {brl(pix)} à vista no Pix</p>
                <p className="mt-1 text-[12.5px] text-muted-foreground">Plano anual · Acesso por 12 meses<br />Total parcelado: R$ {brl(total)}</p>
              </>
            ) : (
              <>
                <p className="flex items-baseline justify-center whitespace-nowrap font-display font-extrabold leading-none tracking-[-0.03em]"><span className="text-[18px]">R$&nbsp;</span><span className="text-[46px] lg:text-[52px]">{priceLabel(tier.price)}</span><span className="text-[14px] font-medium text-muted-foreground">&nbsp;/mês</span></p>
                <p className="mt-2 text-[12.5px] text-muted-foreground">Cobrança mensal</p>
              </>
            )}
          </div>

          <div className={featured ? "cta-flow mt-5" : "mt-5"}>
            <a
              href={annual ? tier.urls.annual : tier.urls.monthly}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex h-12 w-full items-center justify-center rounded-full text-base font-semibold transition hover:brightness-95 ${featured ? "bg-offer-rose text-primary-foreground" : "border border-offer-rose/50 bg-secondary text-offer-headline"}`}
            >
              Ativar meu robô
            </a>
          </div>
          <p className="mt-3 text-center text-[12.5px] text-muted-foreground">7 dias de garantia • Cancele quando quiser</p>

          <div className="my-5 h-px bg-border" />
          <p className="text-[13px] font-semibold text-offer-sub">Integrações de afiliado</p>
          <p className="mt-2 text-[15px] font-bold text-offer-headline">{tier.basic ? "Foco total na Shopee" : "5 marketplaces disponíveis"}</p>
          <p className="mt-1 text-[13px] text-muted-foreground">{tier.basic ? "Integração com afiliado Shopee." : "Shopee, Mercado Livre, Amazon, AliExpress e Temu."}</p>

          <div className="my-5 h-px bg-border" />
          <ul className="space-y-2.5">
            {capItems.map(([n, t, trail]) => n === 0 ? (
              <li key={t} className="flex items-center gap-2.5 text-[15px] text-muted-foreground">
                <span aria-hidden className="grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full border border-border"><Minus className="h-3 w-3" /></span>{t}
              </li>
            ) : (
              <li key={t} className="flex items-center gap-2.5 text-[15px]"><CheckBadge /><span>{n !== null && <strong className="mr-1 font-extrabold">{n}</strong>}{t}{trail && <strong className="ml-1 font-extrabold">{trail}</strong>}</span></li>
            ))}
            {featureItems.map(([t, notBasic]) => notBasic && tier.basic ? (
              <li key={t} className="flex items-center gap-2.5 text-[15px] text-muted-foreground">
                <span aria-hidden className="grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full border border-border"><Minus className="h-3 w-3" /></span>{t}
              </li>
            ) : (
              <li key={t} className="flex items-center gap-2.5 text-[15px]"><CheckBadge />{t}</li>
            ))}
          </ul>
        </div>
      </div>
    );
  };

  const tab = "relative flex h-11 flex-1 whitespace-nowrap items-center justify-center gap-1.5 rounded-full px-5 text-[15px] font-semibold transition";
  return (
    <section id="oferta" className="relative scroll-mt-16 bg-[linear-gradient(180deg,var(--offer-bg)_0%,var(--offer-bg-deep)_100%)] pb-20 pt-12 text-offer-headline md:pb-24 md:pt-16">
      <div className="container-v">
        <div className="text-center">
          <Logo className="mx-auto h-9 md:h-10" />
          <h2 className="mt-4 font-display text-[clamp(2rem,5vw,3.25rem)] font-extrabold leading-[1.05] tracking-[-0.035em]">Escolha seu Robô de Achadinhos</h2>
          <p className="mt-3 text-[17px] text-muted-foreground">Deixe a divulgação trabalhar por você.</p>
        </div>
        <div className="mx-auto mt-8 flex max-w-[460px] rounded-full border border-border bg-card p-1 shadow-sm">
          <button type="button" onClick={() => setAnnual(false)} className={`${tab} ${!annual ? "bg-offer-rose text-primary-foreground" : "text-muted-foreground"}`}>Mensal</button>
          <button type="button" onClick={() => setAnnual(true)} className={`${tab} ${annual ? "bg-offer-rose text-primary-foreground" : "text-muted-foreground"}`}>
            Anual com desconto
            <span className="absolute -top-3 right-2 rounded-full border-2 border-card bg-success px-2 py-px text-[10.5px] font-bold text-success-foreground">Economize 18%</span>
          </button>
        </div>
        <div className="mx-auto mt-12 grid max-w-[1120px] items-start gap-6 lg:grid-cols-3">
          <Card tier={essencial} />
          <div className="relative">
            <span className="absolute -top-3.5 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-offer-rose px-4 py-1 text-[12px] font-bold uppercase tracking-[0.08em] text-primary-foreground lg:-top-6">Melhor custo-benefício</span>
            <Card tier={business} featured />
          </div>
          <Card tier={pro} />
        </div>
      </div>
    </section>
  );
}

type ProofCard = { name: string; initials: string; time: string; quote: string; photo?: string };

const proofReviews: ProofCard[] = [
  { name: "Rafaela Almeida", initials: "RA", photo: proofRafaela, time: "há 3 dias", quote: "A Vupia mudou minha rotina! Consigo organizar todas as ofertas em um só lugar e compartilhar com minha família. Muito prática e fácil de usar!" },
  { name: "Achadinhos da Amanda", initials: "AA", photo: proofGroupAmanda, time: "há 5 dias", quote: "A automação dos grupos é o que mais nos ajuda. Antes perdíamos horas enviando ofertas, agora a Vupia faz isso por nós. Ganhamos tempo para focar em outras coisas." },
  { name: "Tatiane Pereira", initials: "TP", photo: proofTatiane, time: "há 4 dias", quote: "Muito fácil de usar, mesmo pra quem não tem muita afinidade com tecnologia. A Vupia deixa tudo organizado e ainda me ajuda a economizar tempo todos os dias." },
  { name: "Ofertas do Ricardo", initials: "OR", photo: proofGroupRicardo, time: "há 1 semana", quote: "Ferramenta completa e confiável. Automatizei os grupos e hoje economizo muito tempo. Recomendo para quem trabalha com ofertas!" },
  { name: "Felipe Nascimento", initials: "FN", photo: proofFelipe, time: "há 1 semana", quote: "Suporte excelente! Tive uma dúvida e fui atendido super rápido. A equipe realmente se importa com o cliente." },
  { name: "Achadinhos da Família", initials: "AF", photo: proofGroupJacqueline, time: "há 1 semana", quote: "Estamos gostando muito! Conseguimos salvar as ofertas favoritas e compartilhar com os grupos da família. Tudo em um só lugar, de forma simples." },
  { name: "Juliana Martins", initials: "JM", photo: proofJuliana, time: "há 3 semanas", quote: "Interface simples e intuitiva. Em poucos minutos já estava organizando minhas ofertas. Parabéns pelo trabalho!" },
  { name: "Promoções do Lucas", initials: "PL", photo: proofGroupLucas, time: "há 2 semanas", quote: "Uso a Vupia para organizar as promoções da minha loja e tem sido incrível. Tudo fica mais organizado e visual, e meus clientes amam!" },
  { name: "Cupons do Marcos", initials: "CM", photo: proofGroupMarcos, time: "há 3 semanas", quote: "A Vupia realmente facilita. Uso no meu celular o tempo todo e funciona super bem. Já indiquei para vários amigos!" },
];

function ProofStars({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <span className="flex gap-0.5" aria-label="5 de 5 estrelas">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`${className} fill-proof-star text-proof-star`} />
      ))}
    </span>
  );
}

function ProofCardItem({ card }: { card: ProofCard }) {
  return (
    <article className="rounded-[20px] border border-proof-border bg-proof-card p-[22px] shadow-[0_10px_35px_rgb(36_27_35/4%)] transition-shadow hover:shadow-[0_14px_40px_rgb(36_27_35/9%)]">
      <div className="flex items-start gap-5">
        {card.photo ? (
          <img src={card.photo} alt={card.name} width={60} height={60} loading="lazy" className="h-[60px] w-[60px] shrink-0 rounded-full object-cover" />
        ) : (
          <span className="grid h-[60px] w-[60px] shrink-0 place-items-center rounded-full bg-proof-avatar-bg text-lg font-semibold text-proof-rose">
            {card.initials}
          </span>
        )}
        <div className="min-w-0 pb-4">
          <p className="truncate text-[15px] font-bold text-proof-title">{card.name}</p>
          <div className="mt-1 flex items-center gap-2">
            <ProofStars className="h-[18px] w-[18px]" />
            <span className="ml-4 text-sm text-proof-desc">{card.time}</span>
          </div>
        </div>
      </div>
      <p className="-mt-2 pl-[80px] text-base leading-[1.5] text-proof-title/90">“{card.quote}”</p>
    </article>
  );
}

function ProofColumn({ cards, variant, className = "" }: { cards: ProofCard[]; variant: "up" | "down"; className?: string }) {
  return (
    <div className={`h-full overflow-hidden ${className}`}>
      <div className={`${variant === "up" ? "proof-col" : "proof-col-reverse"} flex flex-col gap-4 pb-4`}>
        {[...cards, ...cards].map((c, i) => <ProofCardItem key={`${c.name}-${i}`} card={c} />)}
      </div>
    </div>
  );
}

function SocialProof() {
  const colA = proofReviews.filter((_, i) => i % 3 === 0);
  const colB = proofReviews.filter((_, i) => i % 3 === 1);
  const colC = proofReviews.filter((_, i) => i % 3 === 2);
  return (
    <section className="overflow-hidden bg-proof-bg" aria-label="Prova social">
      <div className="mx-auto w-full max-w-[1180px] px-6 py-16 md:py-[90px]">
          <div className="mx-auto text-center">
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
              <p className="text-[64px] font-semibold leading-none md:text-[76px]" aria-label="Google">
                <span className="text-google-blue">G</span><span className="text-google-red">o</span><span className="text-google-yellow">o</span><span className="text-google-blue">g</span><span className="text-google-green">l</span><span className="text-google-red">e</span>
              </p>
              <p className="text-[72px] font-extrabold leading-none tracking-tight text-proof-title md:text-[86px]">4,9</p>
            </div>
            <div className="mt-4 flex items-center justify-center gap-3">
              <p className="text-[26px] font-bold leading-none text-proof-title">Reviews</p>
              <ProofStars className="h-7 w-7" />
            </div>
          </div>

        <div className="proof-fade-bottom mx-auto mt-[50px] grid h-[600px] max-w-[1060px] gap-[16px] sm:grid-cols-2 lg:h-[560px] lg:grid-cols-3">
          <ProofColumn cards={[...colA, ...colC]} variant="up" className="sm:hidden" />
          <ProofColumn cards={colA} variant="up" className="hidden sm:block" />
          <ProofColumn cards={colB} variant="down" className="hidden sm:block" />
          <ProofColumn cards={colC} variant="up" className="hidden lg:block" />
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const faqs = [
    { question: "Preciso configurar todo dia ou o robô roda sozinho?", answer: "Você configura uma vez e o robô assume a rotina sozinho, garimpando ofertas e enviando nos seus grupos sem você precisar fazer tudo na mão." },
    { question: "O robô ajuda a pegar ofertas com boas comissões?", answer: "Sim. Ele garimpa diariamente as ofertas e gera os links de afiliado para você rodar seus grupos com muito mais agilidade." },
    { question: "Preciso saber mexer com automação ou sistema complexo?", answer: "Não. É simples e direto: você ativa, conecta seus grupos e deixa o robô trabalhar por você." },
    { question: "O plano de R$ 14,90 já coloca o robô para rodar nos meus grupos?", answer: "Sim. O Robô Plus já envia ofertas da Shopee com o seu link de afiliado nos seus grupos, 24h por dia, sem você precisar fazer nada na mão." },
    { question: "O que o robô já faz em cada plano?", answer: "Todos os planos incluem o robô de ofertas rodando 24h com cupom automático. O Plus foca na Shopee; o Prime e o Ultra adicionam Mercado Livre, Amazon, AliExpress e Temu, com mais capacidade de grupos e o Modo Copiador." },
    { question: "Consigo ativar e acompanhar meu robô pelo celular?", answer: "Sim. A plataforma funciona bem no celular, tablet e computador: você ativa, configura e acompanha seu robô de onde estiver." },
    { question: "Quantos números de WhatsApp posso conectar?", answer: "O Plus e o Prime conectam 1 número de WhatsApp cada, e o Ultra conecta 2. Se precisar de mais, você pode adicionar números extras." },
    { question: "Por quanto tempo o acesso é válido?", answer: "No plano mensal, o acesso vale enquanto a assinatura estiver ativa. No plano anual, são 12 meses de acesso com todos os recursos contratados e atualizações liberadas durante esse período." },
    { question: "Existe garantia?", answer: "Sim. Você tem 7 dias de garantia após a compra. Se dentro desse período você achar que a Vupia não é para você, basta entrar em contato com o nosso suporte via WhatsApp para solicitar o reembolso." },
    { question: "Como funciona o suporte?", answer: "Você terá suporte via WhatsApp para dúvidas e orientações relacionadas ao uso da plataforma." },
    { question: "Posso ganhar indicando a Vupia?", answer: "Sim. O Programa de Afiliados paga comissão de 20% recorrente por cada venda feita pelo seu link: você recebe todo mês enquanto o cliente indicado continuar assinante." },
  ];
  return (
    <section id="faq" className="relative isolate overflow-hidden border-t border-faq-border bg-faq-bg py-16 md:py-24">
      <div className="faq-wash" aria-hidden />
      <div className="container-v relative z-10">
        <div className="mx-auto max-w-[720px] text-center">
          <div className="flex items-center justify-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
            <span className="h-px w-10 bg-primary/50" aria-hidden />
            Ajuda & Suporte
            <span className="h-px w-10 bg-primary/50" aria-hidden />
          </div>
          <h2 className="mt-4 text-[clamp(2.2rem,3.4vw,3rem)] font-extrabold leading-[1.05] text-faq-title">
            Dúvidas frequentes.
          </h2>
        </div>

        <div className="mx-auto mt-10 w-full max-w-[760px] lg:mt-14">
          <Accordion type="single" collapsible className="grid w-full gap-2.5">
            {faqs.map(({ question, answer }, index) => (
              <AccordionItem key={question} value={`faq-${index}`} className="overflow-hidden rounded-[12px] border border-faq-border bg-faq-card px-5 shadow-faq-item transition-colors hover:border-faq-hover data-[state=open]:border-primary/60">
                <AccordionTrigger className="min-h-[66px] gap-4 py-3 text-left text-[15px] font-semibold leading-[1.35] text-faq-title hover:no-underline sm:text-[16px] [&>svg]:text-faq-title data-[state=open]:[&>svg]:text-primary">
                  <span>{question}</span>
                </AccordionTrigger>
                <AccordionContent className="pb-6 pr-8 text-[15px] leading-[1.55] text-faq-muted">{answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="mt-10 flex justify-center lg:mt-12">
          <a
            href="#oferta"
            className="inline-flex h-12 items-center justify-center rounded-full bg-offer-rose px-8 text-base font-semibold text-primary-foreground transition hover:brightness-95"
          >
            Ativar meu robô agora
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative bg-footer-bg text-footer-foreground">
      <div className="footer-glow" aria-hidden />
      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6 pb-7 pt-10 sm:px-8 md:pb-10 md:pt-12">
        {/* Celular e tablet: rodapé compacto centralizado */}
        <div className="flex flex-col items-center text-center lg:hidden">
          <Logo variant="light" className="h-10 w-auto" />
          <p className="mt-3 text-[14px] text-footer-muted">Oferta boa a gente compartilha.</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={vupiaConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da Vupia"
              className="inline-flex items-center gap-2 rounded-full border border-footer-border bg-white/5 py-2.5 pl-3 pr-4 text-[13px] font-semibold text-footer-foreground transition hover:border-primary/50 hover:bg-primary/10"
            >
              <Instagram className="h-[18px] w-[18px] text-primary" aria-hidden />
              Instagram
            </a>
            <a
              href={vupiaConfig.whatsappTeamUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp da Vupia"
              className="inline-flex items-center gap-2 rounded-full border border-footer-border bg-white/5 py-2.5 pl-3 pr-4 text-[13px] font-semibold text-footer-foreground transition hover:border-faq-whatsapp/50 hover:bg-faq-whatsapp/10"
            >
              <WhatsAppIcon className="h-[18px] w-[18px] text-faq-whatsapp" aria-hidden />
              WhatsApp
            </a>
          </div>
          <nav
            aria-label="Links principais"
            className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[13px] font-semibold text-footer-foreground"
          >
            <a href="/como-funciona" className="transition hover:text-primary">Como funciona</a>
            <a href="/achadinhos" className="transition hover:text-primary">Achadinhos</a>
            <a href="/programa-de-afiliados" className="transition hover:text-primary">Programa de Afiliados</a>
          </nav>
          <nav
            aria-label="Links legais"
            className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12px] text-footer-muted"
          >
            <a href={vupiaConfig.termsUrl} className="transition hover:text-footer-foreground">Termos de uso</a>
            <a href={vupiaConfig.privacyUrl} className="transition hover:text-footer-foreground">Privacidade</a>
            <a href="#" className="transition hover:text-footer-foreground">Cookies</a>
          </nav>
          <p className="mt-7 text-[11px] text-footer-muted">© 2026 Vupia. Todos os direitos reservados.</p>
        </div>

        {/* Computador: rodapé completo em colunas */}
        <div className="hidden grid-cols-[minmax(0,1.1fr)_minmax(0,2fr)] gap-14 lg:grid">
          <div className="flex flex-col items-start gap-6">
            <div>
              <Logo variant="light" className="h-10 w-auto" />
              <p className="mt-3 text-[14px] text-footer-muted">Oferta boa a gente compartilha.</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={vupiaConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Vupia"
                className="inline-flex items-center gap-2 rounded-full border border-footer-border bg-white/5 py-2.5 pl-3 pr-4 text-[13px] font-semibold text-footer-foreground transition hover:border-primary/50 hover:bg-primary/10"
              >
                <Instagram className="h-[18px] w-[18px] text-primary" aria-hidden />
                Instagram
              </a>
              <a
                href={vupiaConfig.whatsappTeamUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp da Vupia"
                className="inline-flex items-center gap-2 rounded-full border border-footer-border bg-white/5 py-2.5 pl-3 pr-4 text-[13px] font-semibold text-footer-foreground transition hover:border-faq-whatsapp/50 hover:bg-faq-whatsapp/10"
              >
                <WhatsAppIcon className="h-[18px] w-[18px] text-faq-whatsapp" aria-hidden />
                WhatsApp
              </a>
            </div>
          </div>
          <div className="grid grid-cols-5 gap-x-6">
            <FooterLinks title="Produto" links={[['Como funciona', '/como-funciona'], ['Funcionalidades', '#beneficios']]} />
            <FooterLinks title="Conteúdos" newTab links={[['Achadinhos', '/achadinhos'], ['Guias', '/guias'], ['Vupia x envio manual', '/comparativos/vupia-vs-envio-manual'], ['Sobre a Vupia', '/sobre']]} />
            <FooterLinks title="Ferramentas" newTab links={[['Gerador de mensagem grátis', '/ferramentas/gerador-de-mensagem'], ['Ferramenta para achadinhos', '/ferramenta-para-achadinhos'], ['Automação de grupos', '/funcionalidades/automacao-de-grupos']]} />
            <FooterCommunity newTab />
            <FooterLinks title="Legal" newTab links={[['Termos de uso', vupiaConfig.termsUrl], ['Política de privacidade', vupiaConfig.privacyUrl], ['Cookies', '#']]} />
          </div>
        </div>
        <div className="mt-9 hidden border-t border-footer-border pt-6 text-[11px] text-footer-muted lg:flex lg:items-center lg:justify-between">
          <span>© 2026 Vupia. Todos os direitos reservados.</span>
        </div>
      </div>
    </footer>
  );
}

function FooterLinks({ title, links, newTab = false }: { title: string; links: Array<[string, string]>; newTab?: boolean }) {
  return (
    <div>
      <h3 className="text-[13px] font-bold text-footer-foreground">{title}</h3>
      <ul className="mt-3 space-y-2.5">
        {links.map(([label, href]) => (
          <li key={label}>
            {newTab ? (
              <a href={href} target="_blank" rel="noopener noreferrer" className="text-[12px] text-footer-muted transition hover:text-footer-foreground">{label}</a>
            ) : (
              <a href={href} className="text-[12px] text-footer-muted transition hover:text-footer-foreground">{label}</a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function FooterCommunity({ newTab = false }: { newTab?: boolean }) {
  return (
    <div>
      <h3 className="text-[13px] font-bold text-footer-foreground">Comunidade</h3>
      <ul className="mt-3 space-y-2.5">
        <li>
          {newTab ? (
            <a href="/programa-de-afiliados" target="_blank" rel="noopener noreferrer" className="text-[12px] text-footer-muted transition hover:text-footer-foreground">Programa de Afiliados</a>
          ) : (
            <Link to="/programa-de-afiliados" className="text-[12px] text-footer-muted transition hover:text-footer-foreground">Programa de Afiliados</Link>
          )}
        </li>
      </ul>
    </div>
  );
}

function Index() {
  return (
    <main className="overflow-x-clip">
      <Hero />
      <RobotSteps />
      <MainFunctions />
      <AnimatedResources />
      <AvailablePlatforms />
      <Comparison />
      <Offer />
      <SocialProof />
      <Faq />

      <Footer />
    </main>
  );
}
