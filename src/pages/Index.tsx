import { useEffect, useRef, useState, lazy, Suspense } from "react";
import HeroSection from "@/components/HeroSection";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FixedCTA from "@/components/FixedCTA";
import ExitIntentModal from "@/components/ExitIntentModal";
import { trackOfertaVista } from "@/lib/tracking";
import { PRECO } from "@/lib/oferta";
import FaixaCorrida from "@/components/pacote/FaixaCorrida";
import CursosCarrossel from "@/components/pacote/CursosCarrossel";

const AulasSection = lazy(() => import("@/components/pacote/AulasSection"));
const PainPointsSection = lazy(() => import("@/components/PainPointsSection"));
const EtapasSection = lazy(() => import("@/components/pacote/EtapasSection"));
const TestimonialsSection = lazy(() => import("@/components/TestimonialsSection"));
const TargetAudienceSection = lazy(() => import("@/components/TargetAudienceSection"));
const LegadoSection = lazy(() => import("@/components/pacote/LegadoSection"));
const BonusCarrossel = lazy(() => import("@/components/pacote/BonusCarrossel"));
const PecasSection = lazy(() => import("@/components/pacote/PecasSection"));
const OfertaSection = lazy(() => import("@/components/pacote/OfertaSection"));
const GarantiaSection = lazy(() => import("@/components/pacote/GarantiaSection"));
const AuthorSection = lazy(() => import("@/components/AuthorSection"));
const FAQSection = lazy(() => import("@/components/FAQSection"));
const ContactSection = lazy(() => import("@/components/ContactSection"));
const CTASection = lazy(() => import("@/components/CTASection"));
const AgentesSection = lazy(() => import("@/components/pacote/AgentesSection"));

const Index = () => {
  const [splineReady, setSplineReady] = useState(false);
  const [exitOpen, setExitOpen] = useState(false);
  const exitFiredRef = useRef(false);

  useEffect(() => {
    trackOfertaVista(PRECO);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const fire = () => setSplineReady(true);
    if ('requestIdleCallback' in window) {
      const handle = (window as any).requestIdleCallback(fire, { timeout: 2500 });
      return () => (window as any).cancelIdleCallback?.(handle);
    }
    const t = setTimeout(fire, 1500);
    return () => clearTimeout(t);
  }, []);

  // Exit-intent: dispara o popup quando o mouse sai pelo topo (após 4s na página)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try { if (localStorage.getItem('produtor-milionario-exit-accepted') === 'true') return; } catch { /* noop */ }
    const start = Date.now();
    const handle = (e: MouseEvent) => {
      if (exitFiredRef.current) return;
      if (exitOpen) return;
      const to = e.relatedTarget as Node | null;
      if (to !== null) return;
      if (e.clientY > 0) return;
      if (Date.now() - start < 4000) return;
      exitFiredRef.current = true;
      setExitOpen(true);
    };
    document.addEventListener('mouseout', handle);
    return () => document.removeEventListener('mouseout', handle);
  }, [exitOpen]);

  return (
    <div className="fpm-home min-h-screen relative isolate">
      {/* Spline animated background · global */}
      <div className="spline-container fixed inset-0 w-full h-full pointer-events-none overflow-hidden" style={{ zIndex: -1 }}>
        {splineReady && (
          <iframe
            src="https://my.spline.design/animatedbackgroundgradientforweb-jvJDeBWjMvShkjPKxPRUswLq"
            frameBorder="0"
            width="100%"
            height="100%"
            id="aura-spline"
            className="w-full h-full"
            loading="lazy"
            title="Animated background"
          />
        )}
        {/* Dark overlay pra preservar contraste do conteúdo */}
        <div className="absolute inset-0 bg-[#020617]/75 pointer-events-none"></div>
      </div>

      <Header />
      <HeroSection />
      <FaixaCorrida />
      <CursosCarrossel />
      <Suspense fallback={<div className="min-h-[400px]" />}>
        <PainPointsSection />
        <AgentesSection />
        <EtapasSection />
        <AulasSection />
        <LegadoSection />
        <TestimonialsSection />
        <TargetAudienceSection />
        <PecasSection />
        <BonusCarrossel />
        <OfertaSection />
        <GarantiaSection />
        <AuthorSection />
        <FAQSection />
        <ContactSection />
        <CTASection />
      </Suspense>
      <Footer />
      <FixedCTA />

      {/* Exit-intent popup · fechar no X redireciona pro checkout de saída */}
      <ExitIntentModal
        open={exitOpen}
        onOpenChange={setExitOpen}
      />
    </div>
  );
};

export default Index;
