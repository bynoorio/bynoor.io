// Main application module
import { initNavigation } from './navigation.js';
import { initScrollSpy } from './scroll-spy.js';
import { initAnimationEngine, initParallax, initSectionAccentReveal } from './animation-engine.js';
import { initNavLight } from './nav-light.js';
import { initTeachFacade } from './teach-facade.js';
import { initClipboard } from './clipboard.js';
import { initWizardStory } from './wizard-story.js';
import { initValueMarks } from './value-marks.js';
import { initJourneyTime } from './journey-time.js';
import { initHowIWork } from './how-i-work.js';
import { initNour } from './nour.js';
import { initRoomPeek } from './room-peek.js';
import { initFooterLight } from './footer-light.js';
import { initWorkWithMe } from './work-with-me.js';
import { initChannelLight } from './channel-light.js';
import { initCalModal } from './cal-modal.js';
import { initHeroStage } from './hero-stage.js';

// Initialize modules when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // Signal that JS is loaded (used by CSS for no-JS fallbacks)
  document.documentElement.classList.add('js-loaded');

  // Critical UI: initialize immediately
  initNavigation();
  initScrollSpy();
  initTeachFacade();
  initClipboard();
  initWizardStory();
  initWorkWithMe();
  initChannelLight();
  initFooterLight();
  initCalModal();

  // Starting WebGL can hold a cold browser up for half a second: the page shows
  // and answers first. Safari has no requestIdleCallback
  if (window.requestIdleCallback) requestIdleCallback(() => initHeroStage(), { timeout: 1000 });
  else setTimeout(initHeroStage, 100);

  // Set current year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Defer animation/creative modules until after first paint (one frame)
  requestAnimationFrame(() => {
    initAnimationEngine();
    initJourneyTime();
    initParallax();
    initSectionAccentReveal();
    initNavLight();
    initValueMarks();
    initHowIWork();
    initNour();
    initRoomPeek();
  });
});
