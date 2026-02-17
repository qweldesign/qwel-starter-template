// Action Core
import ActionCore from './js/action-core.js';

// Fader
import Fader from './js/fader.js';

// Modal
import Modal from './js/modal.js';

// Slider
import Slider from './js/slider.js';

/**
 * Auto Copyright
 * © 2026 QWEL.DESIGN (https://qwel.design)
 * Released under the MIT License.
 * See LICENSE file for details.
 */
class AutoCopyright {
  constructor(startYear, companyName, elem) {
    elem ??= document.querySelector('.footer__copyright');
    if (elem) elem.innerHTML = this.generate(startYear, companyName);
  }

  generate(startYear, companyName) {
    const currentYear = new Date().getFullYear();
    return `&copy; ${startYear} - ${currentYear} ${companyName}`;
  }
}

new ActionCore.Preset();
new Fader();
new Modal();
new Slider();
new AutoCopyright(2019, 'QWEL.DESIGN');
