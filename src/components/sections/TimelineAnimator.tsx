"use client";

import {
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

const DESKTOP_ROUTE_KEYFRAMES = [0.04, 0.22, 0.48, 0.74, 0.96, 1] as const;
const LG_QUERY = "(min-width: 1024px)";
const MOTION_OK_QUERY = "(prefers-reduced-motion: no-preference)";

const COMPLETED = {
  mobileRoute: "scaleY(1)",
  desktopRoute: "scaleX(1)",
  mobileMarker: "translate3d(0px, 100%, 0px)",
  desktopMarker: "translate3d(100%, -50%, 0px)",
} as const;

function applyCompletedRoute(root: HTMLElement) {
  root
    .querySelector<HTMLElement>('[data-testid="mobile-route-progress"]')
    ?.style.setProperty("transform", COMPLETED.mobileRoute);
  root
    .querySelector<HTMLElement>('[data-testid="desktop-route-progress"]')
    ?.style.setProperty("transform", COMPLETED.desktopRoute);
  root
    .querySelector<HTMLElement>('[data-testid="mobile-vehicle-marker"]')
    ?.style.setProperty("transform", COMPLETED.mobileMarker);
  root
    .querySelector<HTMLElement>('[data-testid="desktop-vehicle-marker"]')
    ?.style.setProperty("transform", COMPLETED.desktopMarker);
}

function clearChapterInlineStyles(root: HTMLElement) {
  root
    .querySelectorAll<HTMLElement>('[data-testid="journey-chapter"]')
    .forEach((chapter) => {
      chapter.style.removeProperty("opacity");
      chapter.style.removeProperty("transform");
    });
}

type TimelineAnimatorProps = {
  children: ReactNode;
  className?: string;
};

export default function TimelineAnimator({
  children,
  className = "",
}: TimelineAnimatorProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [jsReady, setJsReady] = useState(false);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    setJsReady(true);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopMq = window.matchMedia(LG_QUERY);

    let cancelled = false;
    let ctx: { revert: () => void } | null = null;
    let observer: IntersectionObserver | null = null;
    let initialized = false;

    const tearDownAnimation = () => {
      ctx?.revert();
      ctx = null;
      initialized = false;
      setAnimate(false);
      clearChapterInlineStyles(root);
      applyCompletedRoute(root);
    };

    const initAnimation = async () => {
      if (cancelled || initialized || reducedMotion.matches) return;
      initialized = true;
      setAnimate(true);

      // Hide for animation only after JS is ready and we intend to animate.
      root
        .querySelectorAll<HTMLElement>('[data-testid="journey-chapter"]')
        .forEach((chapter) => {
          chapter.style.opacity = "0";
          chapter.style.transform = "translate3d(0, 28px, 0) scale(0.96)";
        });

      if (desktopMq.matches) {
        root
          .querySelector<HTMLElement>('[data-testid="desktop-route-progress"]')
          ?.style.setProperty("transform", "scaleX(0)");
        root
          .querySelector<HTMLElement>('[data-testid="desktop-vehicle-marker"]')
          ?.style.setProperty("transform", "translate3d(0%, -50%, 0)");
      }
      // Mobile: keep completed rail; no scrub.
      root
        .querySelector<HTMLElement>('[data-testid="mobile-route-progress"]')
        ?.style.setProperty("transform", COMPLETED.mobileRoute);
      root
        .querySelector<HTMLElement>('[data-testid="mobile-vehicle-marker"]')
        ?.style.setProperty("transform", COMPLETED.mobileMarker);

      try {
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);

        if (cancelled || reducedMotion.matches) {
          tearDownAnimation();
          return;
        }

        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          const mm = gsap.matchMedia();

          mm.add(`${MOTION_OK_QUERY} and ${LG_QUERY}`, () => {
            const desktopProgress = root.querySelector<HTMLElement>(
              '[data-testid="desktop-route-progress"]',
            );
            const desktopMarker = root.querySelector<HTMLElement>(
              '[data-testid="desktop-vehicle-marker"]',
            );
            if (!desktopProgress || !desktopMarker) return;

            const segment = 1 / (DESKTOP_ROUTE_KEYFRAMES.length - 1);
            const lineKeyframes = DESKTOP_ROUTE_KEYFRAMES.map((scaleX, i) => ({
              scaleX,
              duration: i === 0 ? 0 : segment,
              ease: "none" as const,
            }));

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: root,
                start: "top 80%",
                end: "bottom 20%",
                scrub: 1,
              },
            });

            tl.fromTo(
              desktopProgress,
              { scaleX: 0 },
              { keyframes: lineKeyframes, ease: "none" },
              0,
            );

            // Match the SSR transform shape: translate3d(progress%, -50%, 0).
            tl.fromTo(
              desktopMarker,
              { x: "0%", y: "-50%" },
              {
                keyframes: DESKTOP_ROUTE_KEYFRAMES.map((progress, i) => ({
                  x: `${progress * 100}%`,
                  y: "-50%",
                  duration: i === 0 ? 0 : segment,
                  ease: "none" as const,
                })),
                ease: "none",
              },
              0,
            );
          });

          mm.add(MOTION_OK_QUERY, () => {
            root
              .querySelectorAll<HTMLElement>('[data-testid="journey-chapter"]')
              .forEach((chapter) => {
                gsap.fromTo(
                  chapter,
                  {
                    opacity: 0,
                    y: 28,
                    scale: 0.96,
                  },
                  {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.7,
                    ease: "expo.out",
                    scrollTrigger: {
                      trigger: chapter,
                      start: "top 85%",
                      toggleActions: "restart none none reverse",
                    },
                  },
                );
              });
          });
        }, root);
      } catch {
        tearDownAnimation();
      }
    };

    const syncMotionPreference = () => {
      if (reducedMotion.matches) {
        tearDownAnimation();
        applyCompletedRoute(root);
        return;
      }

      if (initialized) return;

      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer?.disconnect();
            observer = null;
            void initAnimation();
          }
        },
        { rootMargin: "200px 0px" },
      );
      observer.observe(root);
    };

    applyCompletedRoute(root);
    syncMotionPreference();

    const onMotionChange = () => {
      observer?.disconnect();
      observer = null;
      if (reducedMotion.matches) {
        tearDownAnimation();
        applyCompletedRoute(root);
      } else {
        void initAnimation();
      }
    };

    reducedMotion.addEventListener("change", onMotionChange);

    return () => {
      cancelled = true;
      observer?.disconnect();
      reducedMotion.removeEventListener("change", onMotionChange);
      ctx?.revert();
      clearChapterInlineStyles(root);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      data-testid="timeline-animator"
      data-js-ready={jsReady ? "true" : "false"}
      data-timeline-motion={animate ? "animate" : "static"}
      className={className}
    >
      {children}
    </div>
  );
}
