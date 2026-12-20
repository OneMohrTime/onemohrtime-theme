// =============================================================================
// Modules: Change Text
// =============================================================================
// Use GSAP to animate text elements in and out

// Import dependencies
// =============================================================================
import { module as es6Module } from 'modujs';
import CustomCursor from 'custom-cursor.js';

// Set default function and extend it ontop of our imported 'module'
// =============================================================================
export default class extends es6Module {

  // Set initial values
  // =========================================================================
  constructor(m) {
    super(m);

    // Defaults
    this.classes = [];
  }

  // Init module
  // =========================================================================
  init() {
    const cursor = new CustomCursor('.cursor', {
      hideTrueCursor: true,
      focusElements: [
        {
          elements: 'a, button, input[type="submit"], input[type="button"], select, select:read-only .c-button, .f-button, .f-button.is-prev, .f-button.is-next, .c-repeater__summary, .wpforms-icon-choices-item, .flatpickr-input[readonly], .calendly-badge-widget .calendly-badge-content',
          focusClass: 'cursor--focused',
        },
        {
          elements: 'a:disabled, button:disabled, input[type="submit"]:disabled, input[type="button"]:disabled, .c-button:disabled, .is-disabled',
          focusClass: 'cursor--disabled',
        },
        {
          elements: 'p, h1, h2, h3, h4, h5, h6, blockquote, input[type="text"], input[type="email"], input[type="tel"], input[type="url"], input[type="search"], textarea',
          focusClass: 'cursor--focused-text',
        },
        {
          elements: 'abbr',
          focusClass: 'cursor--focused-help',
        },
        {
          elements: 'input[type="range"], .c-gallery__image, .fancybox__viewport.is-draggable',
          focusClass: 'cursor--focused-grab',
        },
        {
          elements: 'input[type="range"]:focus, input[type="range"]:active, .swiper-scrollbar-drag, .fancybox__viewport.is-draggable.is-dragging',
          focusClass: 'cursor--focused-grabbing',
        },
        {
          elements: '.c-banner__foreground, .c-banner__tagline, .c-banner__background, .o-section.is-image .c-media, .c-textMedia__media, .c-repeater__body .c-media',
          focusClass: 'cursor--crosshair',
        },
      ],
    });

    cursor.setPosition(-15, -15).initialize();
  }

  // Destroy
  // =========================================================================
  destroy() {}
}
