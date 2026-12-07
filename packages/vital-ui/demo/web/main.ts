// Scripts set through innerHTML don't run, so the imports at the top of
// NotificationSettings.html are repeated here.
import '@ui-sdk/web/button';
import '@ui-sdk/web/field';
import '@ui-sdk/web/input';
import '@ui-sdk/web/select';
import '@ui-sdk/web/switch';
import { followDocsTheme } from '../frame';
import markup from './NotificationSettings.html?raw';

document.getElementById('app')!.innerHTML = markup;
followDocsTheme();
