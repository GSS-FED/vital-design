/* Register standard custom elements from @ui-sdk/web */
import '@ui-sdk/web/button';
import '@ui-sdk/web/checkbox';
import '@ui-sdk/web/dialog';
import '@ui-sdk/web/field';
import '@ui-sdk/web/input';
import '@ui-sdk/web/menu';
import '@ui-sdk/web/popover';
import '@ui-sdk/web/radio';
import '@ui-sdk/web/select';
import '@ui-sdk/web/separator';
import '@ui-sdk/web/switch';
import '@ui-sdk/web/tabs';
import '@ui-sdk/web/textarea';
import '@ui-sdk/web/tooltip';

/* Register Vital Design custom elements */
export {
  createSplitButtonController,
  defineSplitButtonElements,
  type SplitButtonApi,
  type SplitButtonController,
} from './split-button';

/* Re-export controllers for imperative use */
export {
  createCheckboxController,
  createCheckboxGroupController,
} from '@ui-sdk/web/checkbox';
export { createDialogController } from '@ui-sdk/web/dialog';
export { createInputController } from '@ui-sdk/web/input';
export { createMenuController } from '@ui-sdk/web/menu';
export { createPopoverController } from '@ui-sdk/web/popover';
export { createRadioGroupController } from '@ui-sdk/web/radio';
export { createSelectController } from '@ui-sdk/web/select';
export { createSwitchController } from '@ui-sdk/web/switch';
export { createTabsController } from '@ui-sdk/web/tabs';
export { createTooltipController } from '@ui-sdk/web/tooltip';
