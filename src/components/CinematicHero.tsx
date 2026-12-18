import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { COMPANY } from '../data/agroshopping';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface CinematicHeroProps {
  onHeroExitChange: (hasExited: boolean) => void;
}

interface PhaseWindow {
  inStart: number;
  inEnd: number;
  outStart: number;
  outEnd: number;
}

interface HeroTimingProfile {
  scrollDistance: string;
  fallbackDuration: number;
  scrollCueOutEnd: number;
  phase1OutStart: number;
  phase1OutEnd: number;
  phase2: PhaseWindow;
  phase3: PhaseWindow;
  phase4: PhaseWindow;
  phase5InStart: number;
  phase5InEnd: number;
}

// Breakpoint oficial NEWNEO: celular <= 768px | computador > 768px
const MOBILE_BREAKPOINT = 768;

// Timings calibrados pela inspeção frame-a-frame de hero web.mp4 (8.04s)
// Timeline mestre desktop normalizada em 10 unidades (0.0 -> 10.0)
const DESKTOP_PROFILE: HeroTimingProfile = {
  scrollDistance: '+=4200',
  fallbackDuration: 8.04,
  scrollCueOutEnd: 0.55,
  phase1OutStart: 1.05,
  phase1OutEnd: 1.55,
  phase2: { inStart: 1.7, inEnd: 2.15, outStart: 3.0, outEnd: 3.45 },
  phase3: { inStart: 3.6, inEnd: 4.05, outStart: 4.75, outEnd: 5.15 },
  phase4: { inStart: 5.3, inEnd: 5.8, outStart: 7.05, outEnd: 7.5 },
  phase5InStart: 7.7,
  phase5InEnd: 8.35,
};

// Duração base do ciclo mobile (hero-mobile.mp4 = 8.0s)
const MOBILE_CYCLE_DURATION = 8.0;

export function CinematicHero({ onHeroExitChange }: CinematicHeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const durationRef = useRef<number>(DESKTOP_PROFILE.fallbackDuration);
  const desiredTimeRef = useRef<number>(0);
  const metadataReadRef = useRef<boolean>(false);
  const mobileTimelineRef = useRef<gsap.core.Timeline | null>(null);

  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth <= MOBILE_BREAKPOINT : false,
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );
  const [autoplayBlocked, setAutoplayBlocked] = useState<boolean>(false);

  // Detecta cruzamento do breakpoint 768px com debounce ~200ms e preferência de movimento reduzido
  useEffect(() => {
    let resizeTimer: number | undefined;

    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        const nextIsMobile = window.innerWidth <= MOBILE_BREAKPOINT;
        setIsMobile((prev) => (prev === nextIsMobile ? prev : nextIsMobile));
      }, 200);
    };

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);

    window.addEventListener('resize', handleResize, { passive: true });
    motionQuery.addEventListener('change', onMotionChange);

    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, []);

  // Reseta estado de fallback ao trocar de modo
  useEffect(() => {
    setAutoplayBlocked(false);
  }, [isMobile, prefersReducedMotion]);

  // Carrega SOMENTE o vídeo do dispositivo atual (16:9 no PC, 9:16 leve no celular)
  const videoSrc = isMobile ? '/media/hero-mobile.mp4' : '/media/hero-web.mp4';
  const posterSrc = isMobile ? '/media/hero-mobile-poster.jpg' : '/media/hero-web-poster.jpg';
  const finalFrameSrc = isMobile ? '/media/hero-mobile-final.jpg' : '/media/hero-web-final.jpg';

  // DESKTOP: leitura única de metadados e controle seguro de seek sem acúmulo
  useEffect(() => {
    if (isMobile || prefersReducedMotion) return;

    const video = videoRef.current;
    if (!video) return;

    durationRef.current = DESKTOP_PROFILE.fallbackDuration;
    metadataReadRef.current = false;

    const readDurationOnce = () => {
      if (metadataReadRef.current) return;
      if (Number.isFinite(video.duration) && video.duration > 0) {
        durationRef.current = video.duration;
        metadataReadRef.current = true;
      }
      if (!video.paused) {
        video.pause();
      }
    };

    const handleSeeked = () => {
      const target = desiredTimeRef.current;
      if (Math.abs(video.currentTime - target) > 0.025 && !video.seeking) {
        try {
          video.currentTime = target;
        } catch {
          // Ignora erro transitório antes de metadata
        }
      }
    };

    if (video.readyState >= 1) {
      readDurationOnce();
    } else {
      video.addEventListener('loadedmetadata', readDurationOnce, { once: true });
    }

    video.addEventListener('seeked', handleSeeked);

    return () => {
      video.removeEventListener('loadedmetadata', readDurationOnce);
      video.removeEventListener('seeked', handleSeeked);
    };
  }, [isMobile, prefersReducedMotion]);

  // MOBILE e REDUCED-MOTION: header transparente no hero / sólido depois dele (sem pin nem ScrollTrigger)
  // No mobile também controla autoplay em loop + pausa ao sair da tela + fallback se autoplay for bloqueado
  useEffect(() => {
    if (!isMobile && !prefersReducedMotion) return;

    const section = sectionRef.current;
    if (!section) return;

    const video = videoRef.current;

    const syncTimelineToVideo = () => {
      const tl = mobileTimelineRef.current;
      if (!tl || !video) return;
      const dur =
        Number.isFinite(video.duration) && video.duration > 0
          ? video.duration
          : MOBILE_CYCLE_DURATION;
      tl.timeScale(MOBILE_CYCLE_DURATION / dur);
      const mapped = ((video.currentTime % dur) / dur) * MOBILE_CYCLE_DURATION;
      if (Math.abs(tl.time() - mapped) > 0.25) {
        tl.time(mapped);
      }
    };

    const startMobilePlayback = () => {
      if (!isMobile || prefersReducedMotion || !video) return;
      video.muted = true;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setAutoplayBlocked(false);
            syncTimelineToVideo();
            mobileTimelineRef.current?.play();
          })
          .catch(() => {
            setAutoplayBlocked(true);
            mobileTimelineRef.current?.pause(0);
          });
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const inView = entry.isIntersecting;
        onHeroExitChange(!inView);

        if (isMobile && !prefersReducedMotion && video) {
          if (inView) {
            startMobilePlayback();
          } else {
            if (!video.paused) video.pause();
            mobileTimelineRef.current?.pause();
          }
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(section);

    if (isMobile && !prefersReducedMotion && video) {
      video.addEventListener('playing', syncTimelineToVideo);
      video.addEventListener('loadedmetadata', syncTimelineToVideo, { once: true });
      startMobilePlayback();
    }

    return () => {
      observer.disconnect();
      if (video) {
        video.removeEventListener('playing', syncTimelineToVideo);
        video.removeEventListener('loadedmetadata', syncTimelineToVideo);
      }
    };
  }, [isMobile, prefersReducedMotion, onHeroExitChange]);

  // GSAP: Desktop = timeline mestre pinada no scroll | Mobile = ciclo sincronizado em loop de 8s (sem pin/scrub)
  useGSAP(
    () => {
      const section = sectionRef.current;
      const video = videoRef.current;
      if (!section || prefersReducedMotion) return;

      // ────────────────────────────────────────────────────────────────────────
      // MODO CELULAR (<= 768px): ciclo automático sincronizado à duração (8s), SEM pin e SEM seek por scroll
      // ────────────────────────────────────────────────────────────────────────
      if (isMobile) {
        if (autoplayBlocked) {
          gsap.set('.hero-phase-1', { autoAlpha: 1, y: 0 });
          gsap.set(['.hero-phase-2', '.hero-phase-3', '.hero-phase-4', '.hero-phase-5'], {
            autoAlpha: 0,
            y: 0,
          });
          gsap.set('.hero-progress-fill', { scaleX: 0, transformOrigin: 'left center' });
          return;
        }

        gsap.set('.hero-phase-1', { autoAlpha: 1, y: 0 });
        gsap.set(['.hero-phase-2', '.hero-phase-3', '.hero-phase-4', '.hero-phase-5'], {
          autoAlpha: 0,
          y: 16,
        });
        gsap.set('.hero-progress-fill', { scaleX: 0, transformOrigin: 'left center' });
        gsap.set('.hero-scrim-top', { opacity: 0.62 });
        gsap.set('.hero-scrim-bottom-left', { opacity: 0.68 });
        gsap.set('.hero-scrim-right', { opacity: 0 });

        // Timeline de 8.0s em loop infinito calibrada no hero-mobile.mp4 (sem blur animado)
        const mobileCycle = gsap.timeline({
          repeat: -1,
          defaults: { ease: 'power2.out' },
        });

        mobileCycle.to(
          '.hero-progress-fill',
          { scaleX: 1, duration: MOBILE_CYCLE_DURATION, ease: 'none' },
          0,
        );

        // Fase 01 (0.0s -> 1.45s): Abertura — máquina dispensadora
        mobileCycle.to('.hero-phase-1', { autoAlpha: 0, y: -12, duration: 0.35, ease: 'power2.inOut' }, 1.15);

        // Fase 02 (1.6s -> 3.45s): Queda da ração em câmera lenta
        mobileCycle.to('.hero-phase-2', { autoAlpha: 1, y: 0, duration: 0.4 }, 1.6);
        mobileCycle.to('.hero-phase-2', { autoAlpha: 0, y: -12, duration: 0.35, ease: 'power2.inOut' }, 3.15);

        // Fase 03 (3.65s -> 5.25s): Revelação do pote verde Agroshopping
        mobileCycle.to('.hero-phase-3', { autoAlpha: 1, y: 0, duration: 0.4 }, 3.65);
        mobileCycle.to('.hero-phase-3', { autoAlpha: 0, y: -12, duration: 0.35, ease: 'power2.inOut' }, 4.95);

        // Fase 04 (5.4s -> 6.6s): Chegada do pastor-alemão
        mobileCycle.to('.hero-phase-4', { autoAlpha: 1, y: 0, duration: 0.38 }, 5.4);
        mobileCycle.to('.hero-phase-4', { autoAlpha: 0, y: -12, duration: 0.32, ease: 'power2.inOut' }, 6.32);

        // Fase 05 (6.72s -> 7.82s): Encerramento com CTA, reiniciando suavemente com o loop do vídeo
        mobileCycle.to('.hero-phase-5', { autoAlpha: 1, y: 0, duration: 0.38 }, 6.72);
        mobileCycle.to('.hero-phase-5', { autoAlpha: 0, y: -10, duration: 0.25, ease: 'power2.in' }, 7.72);
        mobileCycle.set('.hero-phase-1', { y: 12 }, 7.75);
        mobileCycle.to('.hero-phase-1', { autoAlpha: 1, y: 0, duration: 0.25 }, 7.75);

        mobileTimelineRef.current = mobileCycle;

        return () => {
          mobileTimelineRef.current = null;
          mobileCycle.kill();
        };
      }

      // ────────────────────────────────────────────────────────────────────────
      // MODO COMPUTADOR (> 768px): Timeline Mestre GSAP pinada e controlada pelo scroll (aprovado)
      // ────────────────────────────────────────────────────────────────────────
      const profile = DESKTOP_PROFILE;

      const syncVideoToTimeline = (progress: number) => {
        if (!video) return;
        const safeDuration = Math.max(0.1, durationRef.current - 0.04);
        const clampedProgress = Math.min(1, Math.max(0, progress));
        const targetTime = clampedProgress * safeDuration;
        desiredTimeRef.current = targetTime;

        if (video.readyState < 1) return;
        if (video.seeking) return;

        if (Math.abs(video.currentTime - targetTime) > 0.016) {
          try {
            video.currentTime = targetTime;
          } catch {
            // Proteção caso o navegador ainda esteja decodificando o cabeçalho
          }
        }
      };

      // Estados iniciais determinísticos (Fase 01 visível de imediato; demais ocultas)
      gsap.set('.hero-phase-1', { autoAlpha: 1, y: 0 });
      gsap.set('.hero-scroll-cue', { autoAlpha: 1, y: 0 });
      gsap.set(['.hero-phase-2', '.hero-phase-3', '.hero-phase-4', '.hero-phase-5'], {
        autoAlpha: 0,
        y: 22,
      });
      gsap.set('.hero-progress-fill', { scaleX: 0, transformOrigin: 'left center' });
      gsap.set('.hero-scrim-bottom-left', { opacity: 0.72 });
      gsap.set('.hero-scrim-right', { opacity: 0 });
      gsap.set('.hero-scrim-top', { opacity: 0.28 });
      gsap.set('.hero-exit-veil', { opacity: 0 });

      const master = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: {
          id: 'agroshopping-hero-master',
          trigger: section,
          start: 'top top',
          end: profile.scrollDistance,
          pin: true,
          scrub: 0.45,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onLeave: () => onHeroExitChange(true),
          onEnterBack: () => onHeroExitChange(false),
          onRefresh: (self) => {
            if (self.progress >= 1) {
              onHeroExitChange(true);
            } else {
              onHeroExitChange(false);
            }
          },
        },
        // Fonte única de verdade: o progresso suavizado da timeline dirige o vídeo
        onUpdate: function () {
          syncVideoToTimeline(this.progress());
        },
      });

      // Barra de progresso cinematográfica contínua de 0 a 10
      master.to('.hero-progress-fill', { scaleX: 1, duration: 10, ease: 'none' }, 0);

      // Indicador "ROLE PARA EXPLORAR" desaparece suavemente logo no início do scroll
      master.to(
        '.hero-scroll-cue',
        { autoAlpha: 0, y: 12, duration: profile.scrollCueOutEnd, ease: 'power2.in' },
        0,
      );

      // FASE 01 — Saída da abertura
      master.to(
        '.hero-phase-1',
        {
          autoAlpha: 0,
          y: -18,
          duration: profile.phase1OutEnd - profile.phase1OutStart,
          ease: 'power2.inOut',
        },
        profile.phase1OutStart,
      );
      master.to(
        '.hero-scrim-bottom-left',
        { opacity: 0.18, duration: 0.6, ease: 'none' },
        profile.phase1OutStart,
      );

      // FASE 02 — Queda da ração
      master.to(
        '.hero-scrim-right',
        { opacity: 0.72, duration: 0.5, ease: 'none' },
        profile.phase2.inStart - 0.15,
      );
      master.to(
        '.hero-phase-2',
        {
          autoAlpha: 1,
          y: 0,
          duration: profile.phase2.inEnd - profile.phase2.inStart,
        },
        profile.phase2.inStart,
      );
      master.to(
        '.hero-phase-2',
        {
          autoAlpha: 0,
          y: -16,
          duration: profile.phase2.outEnd - profile.phase2.outStart,
          ease: 'power2.inOut',
        },
        profile.phase2.outStart,
      );
      master.to(
        '.hero-scrim-right',
        { opacity: 0, duration: 0.45, ease: 'none' },
        profile.phase2.outStart,
      );

      // FASE 03 — Revelação do pote
      master.to(
        '.hero-scrim-top',
        { opacity: 0.55, duration: 0.45, ease: 'none' },
        profile.phase3.inStart - 0.1,
      );
      master.to(
        '.hero-phase-3',
        {
          autoAlpha: 1,
          y: 0,
          duration: profile.phase3.inEnd - profile.phase3.inStart,
        },
        profile.phase3.inStart,
      );
      master.to(
        '.hero-phase-3',
        {
          autoAlpha: 0,
          y: -16,
          duration: profile.phase3.outEnd - profile.phase3.outStart,
          ease: 'power2.inOut',
        },
        profile.phase3.outStart,
      );

      // FASE 04 — Chegada do pastor-alemão
      master.to(
        '.hero-phase-4',
        {
          autoAlpha: 1,
          y: 0,
          duration: profile.phase4.inEnd - profile.phase4.inStart,
        },
        profile.phase4.inStart,
      );
      master.to(
        '.hero-phase-4',
        {
          autoAlpha: 0,
          y: -16,
          duration: profile.phase4.outEnd - profile.phase4.outStart,
          ease: 'power2.inOut',
        },
        profile.phase4.outStart,
      );

      // FASE 05 — Encerramento + CTA
      master.to(
        '.hero-scrim-bottom-left',
        { opacity: 0.84, duration: 0.6, ease: 'none' },
        profile.phase5InStart - 0.15,
      );
      master.to(
        '.hero-scrim-top',
        { opacity: 0.35, duration: 0.6, ease: 'none' },
        profile.phase5InStart - 0.15,
      );
      master.to(
        '.hero-phase-5',
        {
          autoAlpha: 1,
          y: 0,
          duration: profile.phase5InEnd - profile.phase5InStart,
        },
        profile.phase5InStart,
      );

      // Transição sutil na borda inferior ao final da narrativa
      master.to('.hero-exit-veil', { opacity: 1, duration: 0.5, ease: 'none' }, 9.5);

      return () => {
        master.kill();
      };
    },
    {
      scope: sectionRef,
      dependencies: [isMobile, prefersReducedMotion, autoplayBlocked],
      revertOnUpdate: true,
    },
  );

  // Modo estático acessível para prefers-reduced-motion: frame final + CTA sem pin e sem autoplay
  if (prefersReducedMotion) {
    return (
      <section
        id="inicio"
        ref={sectionRef}
        aria-label="Experiência Agroshopping"
        className="relative h-[100svh] w-full overflow-hidden bg-[#102719]"
      >
        <img
          src={finalFrameSrc}
          alt="Agroshopping — O Shopping do seu pet"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_12%_88%,rgba(8,21,13,0.84)_0%,rgba(8,21,13,0.44)_44%,transparent_75%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[36%] bg-gradient-to-b from-[#08150D]/72 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-16 z-10 px-6 sm:px-10 lg:px-14">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-lg">
              <p className="hero-text-shadow mb-3 text-xs font-bold tracking-[0.22em] text-[#F2C230] uppercase">
                {COMPANY.name}
              </p>
              <h1 className="hero-text-shadow font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.03em] text-[#F6F3E9] sm:text-5xl lg:text-6xl">
                {COMPANY.name}.
              </h1>
              <p className="hero-text-shadow mt-2.5 text-lg font-medium text-[#F2C230] sm:text-xl">
                {COMPANY.slogan}
              </p>
              <div className="mt-6">
                <a
                  href="#nossa-loja"
                  className="btn-tactile btn-primary-gold inline-flex items-center gap-2.5 rounded-sm bg-[#F2C230] px-6 py-3.5 text-sm font-bold text-[#102719] shadow-lg"
                >
                  <span>Conheça nossa loja</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="inicio"
      ref={sectionRef}
      aria-label="Experiência cinematográfica Agroshopping"
      className="relative h-[100svh] w-full overflow-hidden bg-[#102719]"
    >
      {/* Desktop (> 768px): vídeo 16:9 pausado e controlado pelo scroll | Mobile (<= 768px): vídeo 9:16 leve em autoplay + loop */}
      <video
        key={videoSrc}
        ref={videoRef}
        src={videoSrc}
        poster={posterSrc}
        muted
        playsInline
        autoPlay={isMobile}
        loop={isMobile}
        preload="auto"
        disablePictureInPicture
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Overlays localizados para contraste sem escurecer o cachorro nem o pote */}
      <div
        aria-hidden="true"
        className="hero-scrim-top pointer-events-none absolute inset-x-0 top-0 h-[44%] bg-gradient-to-b from-[#08150D]/80 via-[#08150D]/32 to-transparent"
      />
      <div
        aria-hidden="true"
        className="hero-scrim-bottom-left pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_12%_88%,rgba(8,21,13,0.82)_0%,rgba(8,21,13,0.42)_42%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="hero-scrim-right pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_88%_58%,rgba(8,21,13,0.78)_0%,rgba(8,21,13,0.34)_40%,transparent_70%)]"
      />

      {/* FASE 01 — Abertura */}
      <div
        className={`hero-phase-1 pointer-events-none absolute inset-x-0 z-10 px-6 sm:px-10 lg:px-14 ${
          isMobile ? 'bottom-24' : 'bottom-16'
        }`}
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-xl">
            <p className="hero-text-shadow mb-3 text-xs font-bold tracking-[0.22em] text-[#F2C230] uppercase">
              {COMPANY.name}
            </p>
            <h1 className="hero-text-shadow font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.03em] text-[#F6F3E9] sm:text-5xl lg:text-6xl">
              Qualidade em cada grão.
            </h1>
            {autoplayBlocked && (
              <div className="pointer-events-auto mt-6">
                <a
                  href="#nossa-loja"
                  className="btn-tactile btn-primary-gold inline-flex items-center gap-2.5 rounded-sm bg-[#F2C230] px-6 py-3.5 text-sm font-bold text-[#102719] shadow-lg"
                >
                  <span>Conheça nossa loja</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* FASE 02 — Queda da ração */}
      <div
        className={`hero-phase-2 pointer-events-none absolute inset-x-0 z-10 px-6 sm:px-10 lg:px-14 ${
          isMobile ? 'top-[20%]' : 'bottom-[26%]'
        }`}
      >
        <div className={`mx-auto flex max-w-7xl ${isMobile ? '' : 'justify-end'}`}>
          <div className={`max-w-md ${isMobile ? '' : 'text-right'}`}>
            <h2 className="hero-text-shadow font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-[#F6F3E9] sm:text-4xl lg:text-5xl">
              Nutrição que faz a diferença.
            </h2>
          </div>
        </div>
      </div>

      {/* FASE 03 — Revelação do pote (mantém o pote verde na base 100% visível) */}
      <div className="hero-phase-3 pointer-events-none absolute inset-x-0 top-[16%] z-10 px-6 sm:px-10 md:top-[22%] lg:px-14">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-md">
            <h2 className="hero-text-shadow font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-[#F6F3E9] sm:text-4xl lg:text-5xl">
              Porque cuidar é amar.
            </h2>
          </div>
        </div>
      </div>

      {/* FASE 04 — Chegada do pastor-alemão (posicionado no topo-esquerdo compacto, deixando letreiro e cachorro livres) */}
      <div className="hero-phase-4 pointer-events-none absolute inset-x-0 top-[15%] z-10 px-6 sm:px-10 md:top-[18%] lg:px-14">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-xs sm:max-w-sm lg:max-w-[390px]">
            <h2 className="hero-text-shadow font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-[#F6F3E9] sm:text-4xl lg:text-[2.75rem]">
              O melhor para quem está sempre ao seu lado.
            </h2>
          </div>
        </div>
      </div>

      {/* FASE 05 — Encerramento + CTA */}
      <div
        className={`hero-phase-5 pointer-events-none absolute inset-x-0 z-20 px-6 sm:px-10 lg:px-14 ${
          isMobile ? 'top-[14%]' : 'bottom-16'
        }`}
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-md">
            <h2 className="hero-text-shadow font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-[#F6F3E9] sm:text-5xl lg:text-6xl">
              {COMPANY.name}.
            </h2>
            <p className="hero-text-shadow mt-2.5 text-lg font-medium text-[#F2C230] sm:text-xl">
              {COMPANY.slogan}
            </p>
            <div className="pointer-events-auto mt-6">
              <a
                href="#nossa-loja"
                className="btn-tactile btn-primary-gold inline-flex items-center gap-2.5 rounded-sm bg-[#F2C230] px-6 py-3.5 text-sm font-bold text-[#102719] shadow-lg"
              >
                <span>Conheça nossa loja</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Indicador minimalista de scroll */}
      <div
        aria-hidden="true"
        className="hero-scroll-cue pointer-events-none absolute inset-x-0 bottom-7 z-10 flex justify-center md:justify-end md:px-14"
      >
        <div className="flex items-center gap-2.5 text-[11px] font-bold tracking-[0.22em] text-[#F6F3E9]/90 uppercase hero-text-shadow">
          <span>Role para explorar</span>
          <ArrowDown className="scroll-cue-arrow h-3.5 w-3.5 text-[#F2C230]" />
        </div>
      </div>

      {/* Transição sutil na base para receber o fundo creme natural sem corte brusco */}
      <div
        aria-hidden="true"
        className="hero-exit-veil pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 bg-gradient-to-t from-[#102719] to-transparent"
      />

      {/* Linha fina de progresso cinematográfico */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[2px] bg-[#F6F3E9]/15"
      >
        <div className="hero-progress-fill h-full w-full bg-[#F2C230]" />
      </div>
    </section>
  );
}
