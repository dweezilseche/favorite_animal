/* Imports */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

/* GSAP Plugins */
gsap.registerPlugin(ScrollTrigger, SplitText);

/* Hero Animation */
export default class HeroAnimation {
  constructor() {
    this.initDOM();
    this.scrollTriggers = [];
    this.init();
  }

  initDOM() {
    this.DOM = {
      imageContainers: gsap.utils.toArray("[data-img-container]"),
      images: gsap.utils.toArray("[data-img-container] img"),
      imageMasks: gsap.utils.toArray("[data-img-mask]"),
    };
  }

  init() {
    this.createHeroAnimation();
  }

  /**
   * Construit un linear-gradient unique contrôlé par 30 variables CSS (--h0..--h29),
   * puis anime ces variables de 0% -> step% avec un stagger, synchronisé au scroll.
   */
  createHeroAnimation() {
    const COUNT = 30;
    const STEP = 100 / COUNT; // 3.333333...

    this.DOM.imageMasks.forEach((maskEl, index) => {
      // 1) Construire le gradient une seule fois (30 segments pilotés par --h{i})
      const stops = [];
      for (let i = 0; i < COUNT; i++) {
        const start = i * STEP;
        const end = (i + 1) * STEP;

        // Noir (visible) : de start à start + --h{i}
        stops.push(
          `#000 ${start.toFixed(6)}% calc(${start.toFixed(
            6
          )}% + var(--h${i}, 0%))`
        );
        // Transparent : de start + --h{i} à end
        stops.push(
          `transparent calc(${start.toFixed(
            6
          )}% + var(--h${i}, 0%)) ${end.toFixed(6)}%`
        );
      }
      const gradient = `linear-gradient(to top, ${stops.join(",")})`;

      // 2) Appliquer le gradient via une variable CSS
      maskEl.style.setProperty("--mask-gradient", gradient);

      // 3) Init toutes les hauteurs de bandes à 0% (état "noir = 0", donc tout transparent)
      for (let i = 0; i < COUNT; i++) {
        maskEl.style.setProperty(`--h${i}`, "0%");
      }

      // 4) Timeline GSAP + ScrollTrigger : anime chaque --h{i} vers STEP% avec un décalage
      const targetHeight = `${STEP}%`; // 3.333333...
      const staggerEach = 0.03;

      const tl = gsap
        .timeline({
          defaults: { ease: "none", duration: 1 },
          scrollTrigger: {
            trigger: this.DOM.imageContainers[index] || maskEl,
            start: "top top",
            end: "+=80%",
            scrub: 1,
            // markers: true,
          },
        })
        .fromTo(
          this.DOM.images[index],
          { scale: 1 },
          { scale: 1.1, ease: "none" }
        );

      for (let i = 0; i < COUNT; i++) {
        // Offset dans la timeline = stagger “manuel”
        tl.to(maskEl, { [`--h${i}`]: targetHeight }, i * staggerEach);
      }

      // 5) Stockage pour cleanup
      if (tl.scrollTrigger) this.scrollTriggers.push(tl.scrollTrigger);
    });
  }

  destroy() {
    this.scrollTriggers.forEach((st) => st?.kill());
    this.scrollTriggers = [];
  }
}
