import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** Single place where GSAP plugins are registered. Import gsap from here, never from 'gsap'. */
gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };
