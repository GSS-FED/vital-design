import '@ui-sdk/web/autocomplete';
import '@ui-sdk/web/avatar';
import '@ui-sdk/web/button';
import '@ui-sdk/web/checkbox';
import '@ui-sdk/web/combobox';
import '@ui-sdk/web/input';
import '@ui-sdk/web/menu';
import '@ui-sdk/web/pagination';
import '@ui-sdk/web/progress';
import '@ui-sdk/web/select';
import '@ui-sdk/web/toggle';
import '@ui-sdk/web/toolbar';
import '@ui-sdk/web/tooltip';
import markup from './web.html?raw';

// Go-to-page moves the pagination next to it.
document.addEventListener('submit', (event) => {
  const form = event.target;
  if (
    !(form instanceof HTMLFormElement) ||
    !form.matches('.sc-projects [data-slot="table-pagination-jump"]')
  )
    return;
  event.preventDefault();
  const page = Number(new FormData(form).get('page'));
  const pagination = form
    .closest('[data-slot="table-pagination"]')
    ?.querySelector('ui-pagination');
  if (page && pagination) pagination.page = page;
});

export default markup;
