import { createRoot } from 'react-dom/client';
import { followDocsTheme } from '../frame';
import { NotificationSettings } from './NotificationSettings';

createRoot(document.getElementById('app')!).render(
  <NotificationSettings />,
);
followDocsTheme();
