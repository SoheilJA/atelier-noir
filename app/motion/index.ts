import gsap from "gsap";
import Lenis from "lenis";

// هر بلوک مستقیمِ داخل .wrap هر سکشن به‌صورت خودکار نرم وارد می‌شود
const BLOCKS = "main section > .wrap > *, footer .ft-cta, [data-reveal]";
// این‌ها تکی‌تکی (نه یک‌جا) انیمیت می‌شوند
const SPLIT =
  ".grid, .list, .steps, .facts, .materials, .gallery, .practice, .jobs, .clients, .faq, ul, ol, dl";

type Kind = "fade" | "letters";

export function createMotion() {
  const root = document.documentElement;
  const lenis = new Lenis({ lerp: 0.1 });
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // تا وقتی پریلودر نرفته، انیمیشن ورود شروع نمی‌شود
  const ready = () =>
    root.classList.contains("pre") && !root.dataset.ready
      ? new Promise<void>((resolve) => {
          const finish = () => {
            window.clearTimeout(timeout);
            window.removeEventListener("an:ready", finish);
            resolve();
          };
          const timeout = window.setTimeout(finish, 6000);
          window.addEventListener("an:ready", finish, { once: true });
        })
      : Promise.resolve();

  const restore = (el: HTMLElement) => {
    const targets = el.dataset.motion === "letters" ? el.children : [el];
    for (const target of targets) {
      (target as HTMLElement).style.removeProperty("opacity");
      (target as HTMLElement).style.removeProperty("transform");
    }
  };

  const io = new IntersectionObserver(
    async (entries) => {
      const visible = entries.filter((e) => e.isIntersecting);
      if (!visible.length) return;
      visible.forEach((e) => io.unobserve(e.target));
      await ready();

      const fade: HTMLElement[] = [];
      const letters: HTMLElement[] = [];
      for (const { target } of visible) {
        const el = target as HTMLElement;
        if (!el.isConnected) continue;
        (el.dataset.motion === "letters" ? letters : fade).push(el);
      }

      try {
        for (const [index, el] of fade.entries()) {
          gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            delay: index * 0.08,
            clearProps: "opacity,transform",
            onInterrupt: () => restore(el),
          });
        }
        for (const el of letters) {
          gsap.to(el.children, {
            yPercent: 0,
            duration: 1,
            ease: "power3.out",
            stagger: 0.04,
            clearProps: "transform",
            onInterrupt: () => restore(el),
          });
        }
      } catch {
        [...fade, ...letters].forEach(restore);
      }
    },
    { rootMargin: "0px 0px -6% 0px" },
  );

  const counter = new IntersectionObserver(
    async (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        counter.unobserve(entry.target);
        await ready();
        const el = entry.target as HTMLElement;
        if (!el.isConnected) continue;
        const pad = el.dataset.pad ? Number(el.dataset.pad) : 1;
        const value = Number(el.dataset.count);
        const state = { v: 0 };
        const finish = () => {
          el.textContent = String(value).padStart(pad, "0");
        };
        try {
          gsap.to(state, {
            v: value,
            duration: 1.6,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = String(Math.round(state.v)).padStart(pad, "0");
            },
            onInterrupt: finish,
          });
        } catch {
          finish();
        }
      }
    },
    { rootMargin: "0px 0px -6% 0px" },
  );

  function hide(el: HTMLElement, kind: Kind) {
    if (kind === "letters") {
      const text = el.textContent ?? "";
      el.textContent = "";
      for (const ch of text) {
        const span = document.createElement("span");
        span.textContent = ch === " " ? "\u00a0" : ch;
        span.style.display = "inline-block";
        el.append(span);
      }
      gsap.set(el.children, { yPercent: 120 });
    } else {
      gsap.set(el, { opacity: 0, y: 28 });
    }
  }

  let layers: HTMLElement[] = [];
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const parallax = () => {
    if (!fine) return;
    const y = window.scrollY;
    for (const layer of layers)
      gsap.set(layer, { y: y < window.innerHeight * 1.5 ? y * 0.12 : 0 });
  };
  lenis.on("scroll", parallax);

  function scan(scope: ParentNode, all: boolean) {
    const below = (el: Element) =>
      el.getBoundingClientRect().top > window.innerHeight * 0.92;

    // all=false یعنی بخش‌های بالای فولد که از قبل دیده می‌شوند دست نخورند
    const add = (el: HTMLElement, kind: Kind) => {
      if (el.dataset.motion || (!all && !below(el))) return;
      if (
        el.closest('[data-reveal="none"]') ||
        el.parentElement?.closest('[data-motion="fade"], [data-motion="letters"]')
      )
        return;
      el.dataset.motion = kind;
      try {
        io.observe(el);
        hide(el, kind);
      } catch {
        io.unobserve(el);
        restore(el);
      }
    };

    scope.querySelectorAll<HTMLElement>(BLOCKS).forEach((el) => {
      if (
        el.dataset.motion ||
        el.dataset.reveal === "none" ||
        el.classList.contains("sr-only") ||
        el.closest("dialog")
      )
        return;
      if (el.dataset.reveal === "letters") return add(el, "letters");
      if (el.matches(SPLIT) && !el.dataset.reveal) {
        el.dataset.motion = "split";
        Array.from(el.children).forEach((child) =>
          add(child as HTMLElement, "fade"),
        );
        return;
      }
      add(el, "fade");
    });

    scope.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
      if (el.dataset.counting || (!all && !below(el))) return;
      el.dataset.counting = "1";
      el.dataset.pad = String((el.textContent ?? "").length);
      el.textContent = "0".repeat(Number(el.dataset.pad));
      counter.observe(el);
    });

    layers = Array.from(
      document.querySelectorAll<HTMLElement>("[data-parallax]"),
    );
    parallax();
  }

  return { scan, refresh: () => lenis.resize() };
}
