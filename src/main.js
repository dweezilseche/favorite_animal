// ============================================
// Imports des librairies
// ============================================
import "./style.scss";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import MouseFollower from "mouse-follower";

// ============================================
// GSAP Plugins
// ============================================
MouseFollower.registerGSAP(gsap);
gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);

// ============================================
// Imports des modules d'animation
// ============================================
import HeroAnimation from "./heroAnimation.js";
import TextAnimation from "./textAnimation.js";
import ImageParallax from "./imageParallax.js";

// ============================================
// Mouse Follower
// ============================================
const cursor = new MouseFollower();

// ============================================
// Custom Easings
// ============================================
CustomEase.create("preloader", "0.9, 0, 0.1, 1");
CustomEase.create("hop", "0.9, 0, 0.1, 1");
CustomEase.create("slider", ".87,0,.13,1");

// ============================================
// Initialisation des animations
// ============================================
const heroAnimation = new HeroAnimation();
const textAnimation = new TextAnimation();
const imageParallax = new ImageParallax();

// ============================================
// Lénis - Smooth Scroll
// ============================================
const lenis = new Lenis({
  autoRaf: true,
});

// ============================================
// Nettoyage au déchargement de la page
// ============================================
window.addEventListener("beforeunload", () => {
  heroAnimation?.destroy();
});
