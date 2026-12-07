import '@ui-sdk/web/alert-dialog';
import '@ui-sdk/web/button';
import '@ui-sdk/web/dialog';
import '@ui-sdk/web/drawer';
import '@ui-sdk/web/field';
import '@ui-sdk/web/input';
import '@ui-sdk/web/popover';
import '@ui-sdk/web/textarea';
import { createToaster } from '@ui-sdk/web/toast';
import markup from './web.html?raw';

/**
 * Gives the <ui-toast-region> inside it a queue of its own and shows the
 * scene's toast while it's on the page, like the React and Svelte scenes do
 * on mount. The showcase keeps the toast up; the contract's 5s default would
 * hide it.
 */
class DialogsToaster extends HTMLElement {
  #toast = createToaster();

  connectedCallback() {
    const region = this.querySelector('ui-toast-region');
    if (!region) return;
    // Upgrade first so the property reaches the element's own setter.
    customElements.upgrade(region);
    (region as HTMLElement & { toaster: unknown }).toaster =
      this.#toast;
    this.#toast.success('已封存「年度報告」', { duration: Infinity });
  }

  disconnectedCallback() {
    this.#toast.dismiss();
  }
}

if (!customElements.get('sc-dialogs-toaster'))
  customElements.define('sc-dialogs-toaster', DialogsToaster);

export default markup;
