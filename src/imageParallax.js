/* Imports */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* GSAP Plugins */
gsap.registerPlugin(ScrollTrigger);

/* Parallax */
export default class ImageParallax {
  constructor() {
    this.initDOM();
    this.scrollTriggers = [];
    this.init();
  }

  initDOM() {
    this.DOM = {
      targets: gsap.utils.toArray("[data-parallax]"),
    };
  }

  init() {
    this.setParallax();
  }

  setParallax() {
    this.DOM.targets.forEach((target) => {
      target.tween = gsap.fromTo(
        target.children[0],
        {
          yPercent: -20,
        },
        {
          yPercent: 20,
          ease: "none",
          scrollTrigger: {
            trigger: target,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });
  }

  kill() {
    if (!this.DOM.targets.length) return;

    this.DOM.targets.forEach((target) => {
      if (target.tween) {
        target.tween.kill();
      }
    });
  }
}
