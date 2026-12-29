// The Fluent 2 web components the reader uses (each import defines its
// element), and the Fluent theme, kept in step with the page's light/dark
// choice: prefers-color-scheme, overridden by html[data-theme].
import '@fluentui/web-components/button.js';
import '@fluentui/web-components/toggle-button.js';
import '@fluentui/web-components/menu-button.js';
import '@fluentui/web-components/anchor-button.js';
import '@fluentui/web-components/tablist.js';
import '@fluentui/web-components/tab.js';
import '@fluentui/web-components/text-input.js';
import '@fluentui/web-components/textarea.js';
import '@fluentui/web-components/slider.js';
import '@fluentui/web-components/switch.js';
import '@fluentui/web-components/checkbox.js';
import '@fluentui/web-components/drawer.js';
import '@fluentui/web-components/drawer-body.js';
import '@fluentui/web-components/divider.js';
import '@fluentui/web-components/badge.js';
import '@fluentui/web-components/dropdown.js';
import '@fluentui/web-components/listbox.js';
import '@fluentui/web-components/option.js';
import '@fluentui/web-components/field.js';
import '@fluentui/web-components/radio-group.js';
import '@fluentui/web-components/radio.js';
import '@fluentui/web-components/accordion.js';
import '@fluentui/web-components/accordion-item.js';
import { setTheme } from '@fluentui/web-components/theme/set-theme.js';
import { webLightTheme, webDarkTheme } from '@fluentui/tokens';

const mq = matchMedia('(prefers-color-scheme: dark)');
function sync() {
  const t = document.documentElement.dataset.theme;
  const dark = t === 'dark' || (t !== 'light' && mq.matches);
  setTheme(dark ? webDarkTheme : webLightTheme);
}
sync();
mq.addEventListener('change', sync);
new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
