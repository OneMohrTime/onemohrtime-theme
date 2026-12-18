// =============================================================================
// Modules: Change Text
// =============================================================================
// Use GSAP to animate text elements in and out

// Import dependencies
// =============================================================================
import { module as es6Module } from 'modujs';
import gsap from 'gsap';

// Set default function and extend it ontop of our imported 'module'
// =============================================================================
export default class extends es6Module {

  // Set initial values
  // =========================================================================
  constructor(m) {
    super(m);

    // Defaults
    this.classes = [];
    this.headlineContext = null;
  }

  // Init module
  // =========================================================================
  init() {
    // Vars
    this.classes = this.el.classList;

    // Determine which Swiper to configure depending on the class
    if (this.el.querySelector('span[id^="headline-"]')) {
      this.approachHeadline();
    }
  }

  // Approach Headlines
  // =========================================================================
  approachHeadline() {
    const headlines = Array.from(
      this.el.querySelectorAll('span[id^="headline-"]')
    ).sort((a, b) => a.id.localeCompare(b.id, undefined, {
      numeric: true
    }));

    this.headlineContext = gsap.context(() => {
      gsap.set(this.el, {
        display: 'flex',
        flexDirection: 'column',
      });
      gsap.set(headlines, {
        display: 'none',
        autoAlpha: 0,
        clipPath: 'inset(100% 0% 0% 0%)',
      });

      const timeline = gsap.timeline({ repeat: -1 });

      headlines.forEach(headline => {
        timeline
          .set(headline, {
            display: 'block',
            autoAlpha: 1,
          })
          .fromTo(headline, {
            clipPath: 'inset(100% 0% 0% 0%)',
          }, {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.65,
            ease: 'power3.out',
          })
          .to({}, {
            duration: 1.4,
          })
          .to(headline, {
            clipPath: 'inset(100% 0% 0% 0%)',
            duration: 0.45,
            ease: 'power2.in',
          })
          .set(headline, {
            display: 'none',
            autoAlpha: 0,
          });
      });
    }, this.el);
  }

  // Destroy
  // =========================================================================
  destroy() {
    this.headlineContext?.revert();
  }
}
