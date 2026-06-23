import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";

// Register ScrollTrigger client-side
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export let lenisInstance: Lenis | null = null;

/**
 * Initializes the Lenis smooth scroll instance and links it to GSAP ScrollTrigger.
 */
export function initScroll(): Lenis | null {
  if (typeof window === "undefined") return null;

  // 1. Instantiate Lenis
  lenisInstance = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // standard expo easing
    orientation: "vertical",
    gestureOrientation: "vertical",
    smoothWheel: true,
  });

  // 2. Synchronize ScrollTrigger with Lenis scroll events
  lenisInstance.on("scroll", () => {
    ScrollTrigger.update();
  });

  // 3. Configure GSAP ScrollTrigger scrollerProxy to target Lenis's scroll calculations
  ScrollTrigger.scrollerProxy(document.body, {
    scrollTop(value) {
      if (arguments.length && lenisInstance && value !== undefined) {
        lenisInstance.scrollTo(value, { immediate: true });
      }
      return lenisInstance ? lenisInstance.scroll : 0;
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
    // Since we are scrolling document.body normally but smoothly, we can use "fixed" pinType.
    pinType: "fixed",
  });

  // 4. Update ScrollTrigger calculations when Lenis changes sizes
  ScrollTrigger.addEventListener("refresh", () => {
    lenisInstance?.resize();
  });

  ScrollTrigger.refresh();

  return lenisInstance;
}

/**
 * Starts the requestAnimationFrame loop to tick Lenis.
 */
export function startRafLoop() {
  if (typeof window === "undefined") return;

  function raf(time: number) {
    lenisInstance?.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);
}

/**
 * Cleans up scroll integration on component unmount.
 */
export function destroyScroll() {
  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }
}
