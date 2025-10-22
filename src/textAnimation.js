/* Imports */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

/* GSAP Plugins */
gsap.registerPlugin(ScrollTrigger, SplitText);

/* Text Animation */
export default class TextAnimation {
  constructor() {
    this.initDOM();
    this.scrollTriggers = [];
    this.init();
  }

  initDOM() {
    this.DOM = {
      textContainers: gsap.utils.toArray("[data-fill-container]"),
      titles: gsap.utils.toArray("[data-fill-title]"),
      paragraphs: gsap.utils.toArray("[data-fill-text]"),
    };
  }

  init() {
    this.createTextAnimation();
  }

  createTextAnimation() {
    // Vérifier que les éléments existent
    if (!this.DOM.paragraphs || this.DOM.paragraphs.length === 0) {
      console.warn("Aucun paragraphe trouvé avec [data-fill-text]");
      return;
    }

    this.splitParagraphs = new SplitText(this.DOM.paragraphs, {
      type: "chars,words",
    });

    gsap.set(this.splitParagraphs.chars, {
      opacity: 0.2,
    });

    const timeline = gsap.timeline({
      defaults: {
        ease: "none",
      },
      scrollTrigger: {
        trigger: ".presentation",
        start: "top 60%",
        end: "bottom 60%",
        scrub: true,
        // markers: true,
      },
    });

    timeline.to(
      this.splitParagraphs.chars,
      {
        opacity: 1,
        stagger: 0.2,
      },
      0
    );

    return timeline;
  }

  destroy() {
    this.scrollTriggers.forEach((st) => st?.kill());
    this.scrollTriggers = [];
  }
}
